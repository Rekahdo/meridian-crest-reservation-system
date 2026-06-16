import { useState } from "react";
import type { Room, Booking } from "./data";
import { Icon } from "./icons";
import EmailNotification from "./EmailNotification";

function confCode() {
  return "MRC-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}

export default function Checkout({
  room,
  checkIn,
  checkOut,
  guests,
  onCancel,
  onComplete,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
  onCancel: () => void;
  onComplete: (b: Booking) => void;
}) {
  const [step, setStep] = useState(1);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [payMethod, setPayMethod] = useState<"hotel" | "online">("hotel");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [cardName, setCardName] = useState("");

  // Persisted confirmation + interception flag captured when the booking
  // is submitted, so step 3 renders the same code/state we saved.
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [showNotification, setShowNotification] = useState(false);

  const nights = Math.max(1, Math.round((+new Date(checkOut) - +new Date(checkIn)) / 86400000));
  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  const canAdvance1 = firstName && lastName && email && phone;
  const canAdvance2 =
    payMethod === "hotel" ||
    (payMethod === "online" && cardNumber.length >= 13 && cardExp && cardCvc && cardName);

  function submit() {
    const booking: Booking = {
      id: Math.random().toString(36).slice(2),
      confirmation: confCode(),
      roomName: room.name,
      guestName: `${firstName} ${lastName}`,
      email,
      phone,
      checkIn,
      checkOut,
      guests,
      nights,
      total,
      paymentMethod: payMethod,
      status: payMethod === "hotel" ? "PENDING_HOTEL_PAYMENT" : "CONFIRMED",
      createdAt: new Date().toISOString(),
    };
    setConfirmedBooking(booking);
    onComplete(booking);
    setStep(3);
    setShowNotification(true);
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee]">
      {showNotification && (
        <EmailNotification 
          email={email} 
          onClose={() => setShowNotification(false)} 
        />
      )}
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-10">
        <button onClick={onCancel} className="text-xs tracking-[0.2em] uppercase text-stone-500 hover:text-stone-900 flex items-center gap-2">
          <Icon.Arrow className="h-3 w-3 rotate-180" /> Return
        </button>

        <h1 className="font-serif text-4xl md:text-5xl mt-6">Confirm your reservation</h1>
        <p className="text-stone-500 mt-2">
          {room.name} · {nights} night{nights > 1 ? "s" : ""} · {guests} guest{guests > 1 ? "s" : ""}
        </p>

        {/* stepper */}
        <div className="mt-10 flex items-center gap-4">
          {[1, 2, 3].map((n, i) => (
            <div key={n} className="flex items-center gap-4 flex-1">
              <div className={`h-9 w-9 rounded-full grid place-items-center text-sm font-medium transition ${step >= n ? "bg-stone-900 text-white" : "bg-stone-200 text-stone-500"}`}>
                {step > n ? <Icon.Check className="h-4 w-4" /> : n}
              </div>
              <div className="text-xs uppercase tracking-[0.2em] text-stone-500 hidden sm:block">
                {["Guest", "Payment", "Receipt"][i]}
              </div>
              {n < 3 && <div className={`flex-1 h-px ${step > n ? "bg-stone-900" : "bg-stone-300"}`} />}
            </div>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="bg-white rounded-3xl border border-stone-200 p-8 min-h-[480px]">
            {step === 1 && (
              <div className="animate-fade-up">
                <h2 className="font-serif text-2xl mb-1">Guest information</h2>
                <p className="text-sm text-stone-500 mb-6">We'll send your confirmation here.</p>

                <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 text-sm mb-6 flex gap-3">
                  <Icon.Sparkle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium mb-1">Automatic account creation</div>
                    If you don't have an account, we'll create one for you automatically. Your
                    username will be your <strong>first name</strong> and your password will be
                    your <strong>last name</strong>.
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <Input label="First name" value={firstName} onChange={setFirstName} />
                  <Input label="Last name" value={lastName} onChange={setLastName} />
                  <Input label="Email address" type="email" value={email} onChange={setEmail} />
                  <Input label="Phone number" value={phone} onChange={setPhone} />
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    disabled={!canAdvance1}
                    onClick={() => setStep(2)}
                    className="bg-stone-900 disabled:bg-stone-300 text-white rounded-xl px-6 py-3 text-sm font-medium flex items-center gap-2"
                  >
                    Continue to payment <Icon.Arrow className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-up">
                <h2 className="font-serif text-2xl mb-1">Payment method</h2>
                <p className="text-sm text-stone-500 mb-6">Choose how you'd like to settle your stay.</p>

                <div className="space-y-3">
                  <PayOption
                    selected={payMethod === "hotel"}
                    onSelect={() => setPayMethod("hotel")}
                    icon={<Icon.Building className="h-5 w-5" />}
                    title="Pay at hotel"
                    subtitle="Confirm reservation now, settle your balance on arrival."
                  />
                  <PayOption
                    selected={payMethod === "online"}
                    onSelect={() => setPayMethod("online")}
                    icon={<Icon.Card className="h-5 w-5" />}
                    title="Pay online now"
                    subtitle="Secure sandbox transaction. Reservation is instantly confirmed."
                  />
                </div>

                {payMethod === "online" && (
                  <div className="mt-6 border border-stone-200 rounded-2xl p-5 grid sm:grid-cols-2 gap-4 animate-fade-up">
                    <div className="sm:col-span-2">
                      <Input label="Card number" value={cardNumber} onChange={(v) => setCardNumber(v.replace(/\D/g, "").slice(0, 16))} placeholder="4242 4242 4242 4242" />
                    </div>
                    <Input label="Name on card" value={cardName} onChange={setCardName} />
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Expiry" value={cardExp} onChange={(v) => setCardExp(v.slice(0, 5))} placeholder="MM/YY" />
                      <Input label="CVC" value={cardCvc} onChange={(v) => setCardCvc(v.replace(/\D/g, "").slice(0, 4))} />
                    </div>
                  </div>
                )}

                <div className="flex justify-between mt-8">
                  <button onClick={() => setStep(1)} className="text-sm text-stone-500 hover:text-stone-900">
                    ← Back
                  </button>
                  <button
                    disabled={!canAdvance2}
                    onClick={submit}
                    className="bg-stone-900 disabled:bg-stone-300 text-white rounded-xl px-6 py-3 text-sm font-medium"
                  >
                    {payMethod === "hotel" ? "Hold reservation" : `Pay $${total.toLocaleString()}`}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-up text-center py-8">
                <SuccessCheck />
                <h2 className="font-serif text-3xl mt-6">Reservation confirmed</h2>
                <p className="text-stone-500 mt-2">
                  A confirmation has been sent to <strong>{email}</strong>.
                </p>

                <div className="mt-8 text-left max-w-sm mx-auto bg-stone-50 rounded-2xl p-5 text-sm space-y-2 border border-stone-200">
                  <Row k="Confirmation" v={confirmedBooking?.confirmation ?? "—"} />
                  <Row k="Suite" v={room.name} />
                  <Row k="Check-in" v={new Date(checkIn).toLocaleDateString()} />
                  <Row k="Check-out" v={new Date(checkOut).toLocaleDateString()} />
                  <Row k="Guests" v={`${guests}`} />
                  <Row k="Status" v={payMethod === "hotel" ? "Pay at hotel" : "Paid online"} />
                </div>

                {/* Implicit account creation notice — the backend's Conditional
                    User Interception matrix returns this flag in
                    {@code BookingResponse.newAccountProvisioned}.  For the demo
                    we always show it (every guest is "new"). */}
                <div className="mt-5 max-w-sm mx-auto text-left bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm">
                  <div className="font-medium text-amber-900 mb-1 flex items-center gap-2">
                    <Icon.Sparkle className="h-4 w-4" /> Your account has been created
                  </div>
                  <div className="text-amber-900/80 text-xs leading-relaxed">
                    <div>Username: <strong>{firstName.toLowerCase()}</strong></div>
                    <div>Password: <strong>{lastName.toLowerCase()}</strong></div>
                  </div>
                </div>

                <button onClick={() => window.location.reload()} className="mt-8 text-xs tracking-[0.2em] uppercase text-stone-600 hover:text-stone-900">
                  Return to homepage
                </button>
              </div>
            )}
          </div>

          {/* order summary */}
          <aside className="bg-stone-900 text-stone-100 rounded-3xl p-6 h-fit">
            <div className="flex gap-4 items-start">
              <img src={room.images[0]} alt="" className="h-20 w-20 rounded-xl object-cover" />
              <div>
                <div className="font-serif text-lg leading-tight">{room.name}</div>
                <div className="text-xs text-stone-400">{room.location}</div>
                <div className="flex items-center gap-1 text-xs text-amber-300 mt-1">
                  <Icon.Star className="h-3 w-3" /> {room.rating} · {room.reviews}
                </div>
              </div>
            </div>
            <div className="border-t border-stone-700 mt-5 pt-5 space-y-2 text-sm">
              <Row k="Check-in" v={new Date(checkIn).toLocaleDateString()} dark />
              <Row k="Check-out" v={new Date(checkOut).toLocaleDateString()} dark />
              <Row k="Guests" v={`${guests}`} dark />
            </div>
            <div className="border-t border-stone-700 mt-5 pt-5 space-y-2 text-sm">
              <Row k={`$${room.price} × ${nights}`} v={`$${subtotal.toLocaleString()}`} dark />
              <Row k="Taxes & fees" v={`$${taxes.toLocaleString()}`} dark />
            </div>
            <div className="border-t border-stone-700 mt-5 pt-5 flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-wider text-stone-400">Total</span>
              <span className="font-serif text-2xl">${total.toLocaleString()}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-wider text-stone-500">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stone-900 focus:ring-2 focus:ring-stone-900/5"
      />
    </label>
  );
}

function PayOption({
  selected,
  onSelect,
  icon,
  title,
  subtitle,
}: {
  selected: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left flex gap-4 items-start p-5 rounded-2xl border transition ${
        selected ? "border-stone-900 bg-stone-50" : "border-stone-200 hover:border-stone-400"
      }`}
    >
      <div className={`h-10 w-10 rounded-full grid place-items-center ${selected ? "bg-stone-900 text-white" : "bg-stone-100 text-stone-700"}`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="font-medium">{title}</div>
        <div className="text-xs text-stone-500 mt-0.5">{subtitle}</div>
      </div>
      <div className={`h-5 w-5 rounded-full border-2 grid place-items-center ${selected ? "border-stone-900" : "border-stone-300"}`}>
        {selected && <div className="h-2 w-2 rounded-full bg-stone-900" />}
      </div>
    </button>
  );
}

function Row({ k, v, dark }: { k: string; v: string; dark?: boolean }) {
  return (
    <div className={`flex justify-between ${dark ? "text-stone-200" : "text-stone-700"}`}>
      <span className={dark ? "text-stone-400" : "text-stone-500"}>{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

function SuccessCheck() {
  return (
    <div className="mx-auto h-24 w-24 rounded-full bg-emerald-50 grid place-items-center">
      <svg viewBox="0 0 100 100" className="h-20 w-20">
        <circle cx="50" cy="50" r="40" className="draw-circle" fill="none" stroke="#10b981" strokeWidth="3" />
        <path d="M30 52 L45 65 L70 38" className="check-path" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
