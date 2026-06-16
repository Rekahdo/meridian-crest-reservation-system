package com.meridiancrest.booking.service;

import com.meridiancrest.booking.client.RoomClient;
import com.meridiancrest.booking.client.UserClient;
import com.meridiancrest.booking.client.dto.ImplicitRegisterRequest;
import com.meridiancrest.booking.client.dto.RoomView;
import com.meridiancrest.booking.client.dto.UserView;
import com.meridiancrest.booking.domain.Booking;
import com.meridiancrest.booking.domain.BookingStatus;
import com.meridiancrest.booking.domain.PaymentMethod;
import lombok.Value;
import com.meridiancrest.booking.dto.BookingDtos.*;
import com.meridiancrest.booking.mapper.BookingMapper;
import com.meridiancrest.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Set;

import static org.springframework.http.HttpStatus.*;

/**
 * Reservation orchestrator implementing the PRD's Conditional User Interception:
 * <ul>
 *   <li><b>Condition A</b> — Feign-call {@code GET /api/users/by-email}; reuse the existing PK.</li>
 *   <li><b>Condition B</b> — Feign-call {@code POST /api/users/implicit}; bind the new PK.</li>
 * </ul>
 * Status becomes {@code CONFIRMED} for online payments or {@code PENDING_HOTEL_PAYMENT} otherwise.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class BookingService {

    private static final BigDecimal TAX_RATE = new BigDecimal("0.12");
    private static final SecureRandom RNG = new SecureRandom();

    private final BookingRepository repo;
    private final BookingMapper     mapper;
    private final UserClient        userClient;
    private final RoomClient        roomClient;

    // ─────────────────────────────────────────────────────────────────────
    @Transactional
    public BookingResponse create(CreateBookingRequest req) {
        validateDates(req);

        RoomView room = roomClient.fetch(req.roomId().toString());
        if (req.guests() > room.maxGuests()) {
            throw new ResponseStatusException(BAD_REQUEST,
                    "Room " + room.name() + " accommodates max " + room.maxGuests() + " guests");
        }

        if (repo.countConflicting(room.id(), req.checkIn(), req.checkOut()) > 0) {
            throw new ResponseStatusException(CONFLICT,
                    "That room is already booked for the requested dates");
        }

        UserResolutionResult resolved = resolveUser(req);

        int nights = (int) ChronoUnit.DAYS.between(req.checkIn(), req.checkOut());
        BigDecimal price    = room.pricePerNight();
        BigDecimal subtotal = price.multiply(BigDecimal.valueOf(nights));
        BigDecimal taxes    = subtotal.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);
        BigDecimal total    = subtotal.add(taxes).setScale(2, RoundingMode.HALF_UP);

        BookingStatus status = req.paymentMethod() == PaymentMethod.PAY_ONLINE
                ? BookingStatus.CONFIRMED
                : BookingStatus.PENDING_HOTEL_PAYMENT;

        Booking saved = repo.save(Booking.builder()
                .confirmation(generateConfirmation())
                .roomId(room.id())
                .userId(resolved.user.id())
                .roomNameSnapshot(room.name())
                .guestNameSnapshot(resolved.user.firstName() + " " + resolved.user.lastName())
                .guestEmailSnapshot(resolved.user.email())
                .checkIn(req.checkIn())
                .checkOut(req.checkOut())
                .guests(req.guests())
                .nights(nights)
                .pricePerNight(price)
                .subtotal(subtotal)
                .taxes(taxes)
                .total(total)
                .paymentMethod(req.paymentMethod())
                .status(status)
                .build());

        log.info("Booking {} created (room={}, user={}, status={}, total={})",
                saved.getConfirmation(), room.name(), resolved.user.email(), status, total);

        // Simulate Async Email Dispatch
        sendConfirmationEmail(saved);

        return decorate(mapper.toResponse(saved), resolved);
    }

    /**
     * Logic for confirmation email. In production, this would publish a
     * message to a queue (RabbitMQ/Kafka) to be consumed by an EmailService.
     */
    private void sendConfirmationEmail(Booking booking) {
        log.info("📧 [Email Service] Sending confirmation {} to {}", 
                booking.getConfirmation(), booking.getGuestEmailSnapshot());
        // Logic to construct HTML template with booking.getConfirmation(), 
        // booking.getCheckIn(), etc. would go here.
    }

    // ─────────────────────────────────────────────────────────────────────
    public List<BookingResponse> listAll() {
        return mapper.toResponseList(repo.findAllByOrderByCreatedAtDesc());
    }

    public BookingResponse get(Long id) {
        return mapper.toResponse(repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Booking " + id + " not found")));
    }

    @Transactional
    public BookingResponse updateStatus(Long id, BookingStatus next) {
        Booking b = repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Booking " + id + " not found"));
        b.setStatus(next);
        return mapper.toResponse(repo.save(b));
    }

    /** Internal: used by room-service (Feign) to compute availability. */
    public Set<Long> occupiedRoomIds(LocalDate checkIn, LocalDate checkOut) {
        if (!checkOut.isAfter(checkIn)) {
            throw new ResponseStatusException(BAD_REQUEST, "checkOut must be after checkIn");
        }
        return repo.findOccupiedRoomIds(checkIn, checkOut);
    }

    // ─────────────────────────────────────────────────────────────────────
    //  Conditional User Interception
    // ─────────────────────────────────────────────────────────────────────
    private UserResolutionResult resolveUser(CreateBookingRequest req) {
        // Condition A — pre-registered?
        ResponseEntity<UserView> existing = userClient.findByEmail(req.email());
        if (existing.getStatusCode().is2xxSuccessful() && existing.getBody() != null) {
            log.info("[Interception/A] Found pre-registered user id={} for email={}",
                    existing.getBody().id(), req.email());
            return new UserResolutionResult(existing.getBody(), false);
        }
        // Condition B — implicit register
        UserView created = userClient.registerImplicit(new ImplicitRegisterRequest(
                req.firstName(), req.lastName(), req.email(), req.phone()));
        log.info("[Interception/B] Provisioned implicit user id={} username={} for email={}",
                created.id(), created.username(), created.email());
        return new UserResolutionResult(created, true);
    }

    private record UserResolutionResult(UserView user, boolean newlyProvisioned) {}

    /** Re-wrap the mapper's output so the new-account flag + username surface in the response. */
    private static BookingResponse decorate(BookingResponse base, UserResolutionResult r) {
        return new BookingResponse(
                base.id(), base.confirmation(),
                base.roomId(), base.roomName(),
                base.userId(), base.guestName(), base.guestEmail(),
                base.checkIn(), base.checkOut(), base.guests(), base.nights(),
                base.pricePerNight(), base.subtotal(), base.taxes(), base.total(),
                base.paymentMethod(), base.status(),
                r.newlyProvisioned, r.user.username(),
                base.createdAt()
        );
    }

    // ─────────────────────────────────────────────────────────────────────
    private static void validateDates(CreateBookingRequest req) {
        if (!req.checkOut().isAfter(req.checkIn())) {
            throw new ResponseStatusException(BAD_REQUEST, "checkOut must be after checkIn");
        }
    }

    private static String generateConfirmation() {
        // MRC-XXXXX  (alphanumeric, easy to read)
        char[] alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789".toCharArray();
        StringBuilder sb = new StringBuilder("MRC-");
        for (int i = 0; i < 5; i++) sb.append(alphabet[RNG.nextInt(alphabet.length)]);
        return sb.toString();
    }
}
