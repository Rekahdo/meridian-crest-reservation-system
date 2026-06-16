import { useEffect, useState } from "react";
import Admin from "./Admin";
import Checkout from "./Checkout";
import Landing from "./Landing";
import SuiteDetail from "./SuiteDetail";
import SuitesPage from "./SuitesPage";
import AccountPortal from "./AccountPortal";
import { AuthProvider } from "./AuthContext";
import { seedBookings, type Booking, type Room } from "./data";

type View =
  | { name: "landing" }
  | { name: "suites" }
  | { name: "detail"; room: Room }
  | { name: "checkout"; room: Room }
  | { name: "account" }
  | { name: "admin" };

const tomorrow = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);
const in3      = () => new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const [view, setView] = useState<View>({ name: "landing" });

  const [checkIn, setCheckIn]   = useState(tomorrow);
  const [checkOut, setCheckOut] = useState(in3);
  const [guests, setGuests]     = useState(2);

  const [bookings, setBookings] = useState<Booking[]>(seedBookings);

  // Scroll to top whenever the view changes.
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [view.name]);

  // Handle cross-component navigation
  useEffect(() => {
    const goAdmin = () => setView({ name: "admin" });
    const goAccount = () => setView({ name: "account" });
    
    window.addEventListener("go-admin", goAdmin);
    window.addEventListener("go-account", goAccount);
    
    return () => {
      window.removeEventListener("go-admin", goAdmin);
      window.removeEventListener("go-account", goAccount);
    };
  }, []);

  function applySearch(s: { checkIn: string; checkOut: string; guests: number }) {
    setCheckIn(s.checkIn);
    setCheckOut(s.checkOut);
    setGuests(s.guests);
  }

  switch (view.name) {
    case "landing":
      return (
        <Landing
          onSearch={(s) => { applySearch(s); setView({ name: "suites" }); }}
          onBrowseAll={() => setView({ name: "suites" })}
        />
      );

    case "suites":
      return (
        <SuitesPage
          checkIn={checkIn} checkOut={checkOut} guests={guests}
          onChangeSearch={applySearch}
          onSelectRoom={(r) => setView({ name: "detail", room: r })}
          onBack={() => setView({ name: "landing" })}
        />
      );

    case "detail":
      return (
        <SuiteDetail
          room={view.room} checkIn={checkIn} checkOut={checkOut} guests={guests}
          onBack={() => setView({ name: "suites" })}
          onBook={() => setView({ name: "checkout", room: view.room })}
        />
      );

    case "checkout":
      return (
        <Checkout
          room={view.room} checkIn={checkIn} checkOut={checkOut} guests={guests}
          onCancel={() => setView({ name: "detail", room: view.room })}
          onComplete={(b) => setBookings((list) => [b, ...list])}
        />
      );

    case "admin":
      return (
        <Admin
          bookings={bookings}
          onUpdate={(id, status) =>
            setBookings((list) => list.map((b) => (b.id === id ? { ...b, status } : b)))
          }
          onExit={() => setView({ name: "landing" })}
        />
      );

    case "account":
      return (
        <AccountPortal 
          onBack={() => setView({ name: "landing" })}
          allBookings={bookings}
        />
      );
  }
}
