package com.meridiancrest.user.service;

import com.meridiancrest.user.domain.UserAccount;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
import java.util.Map;

/**
 * Mints signed JWTs used by the gateway-service to authorize requests.
 */
@Service
@RequiredArgsConstructor
public class JwtService {

    @Value("${app.jwt.secret}")     private String secret;
    @Value("${app.jwt.issuer}")     private String issuer;
    @Value("${app.jwt.ttl-seconds}") private long   ttlSeconds;

    public String issue(UserAccount user) {
        SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        Date now = new Date();
        return Jwts.builder()
                .issuer(issuer)
                .subject(user.getId().toString())
                .claims(Map.of(
                        "username", user.getUsername(),
                        "email",    user.getEmail(),
                        "role",     user.getRole().name()
                ))
                .issuedAt(now)
                .expiration(new Date(now.getTime() + ttlSeconds * 1000))
                .signWith(key)
                .compact();
    }

    public long ttlSeconds() { return ttlSeconds; }
}
