import { useState } from "react";
import { useAuth } from "./AuthContext";
import { type Booking } from "./data";
import { Icon } from "./icons";

export default function AccountPortal({
  onBack,
  allBookings
}: {
  onBack: () => void;
  allBookings: Booking[];
}) {
  const { user, login, logout, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Filter bookings to show only this user's
  const myBookings = allBookings.filter(b => b.email === user?.email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-stone-200 p-10 shadow-sm animate-fade-up">
          <div className="text-center mb-8">
            <div className="font-serif text-3xl">Welcome back</div>
            <p className="text-stone-500 text-sm mt-2">Enter your credentials to access your account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] uppercase tracking-wider text-stone-500">Email Address</label>
              <input 
                type="email" 
                required 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="mt-1 w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900/10"
              />
            </div>
            <div>
              <label className="text-[11px] uppercase tracking-wider text-stone-500">Password</label>
              <input 
                type="password" 
                required 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Your last name"
                className="mt-1 w-full border border-stone-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900/10"
              />
              <p className="text-[10px] text-amber-600 mt-2 italic">Tip: If your account was auto-created during checkout, your password is your Last Name.</p>
            </div>
            <button 
              disabled={loading}
              className="w-full bg-stone-900 text-white rounded-xl py-4 text-sm font-medium hover:bg-stone-800 transition disabled:bg-stone-300"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          <button onClick={onBack} className="w-full mt-6 text-xs text-stone-400 hover:text-stone-900 transition">
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f4ee]">
      <nav className="bg-white border-b border-stone-200 px-6 md:px-12 py-4 flex items-center justify-between sticky top-0 z-30">
        <button onClick={onBack} className="flex items-center gap-2 text-xs uppercase tracking-wider text-stone-500 hover:text-stone-900">
          <Icon.Arrow className="h-3 w-3 rotate-180" /> Back
        </button>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium">{user?.firstName} {user?.lastName}</div>
            <div className="text-[10px] text-stone-500 uppercase tracking-tighter">{user?.role} Account</div>
          </div>
          <button onClick={logout} className="text-xs border border-stone-300 rounded-full px-4 py-2 hover:bg-stone-100 transition">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">
        <header className="mb-10">
          <h1 className="font-serif text-4xl">My Reservations</h1>
          <p className="text-stone-500 mt-2">Manage your current and upcoming stays at The Meridian Crest.</p>
        </header>

        {myBookings.length === 0 ? (
          <div className="bg-white rounded-3xl border-2 border-dashed border-stone-200 p-16 text-center">
            <div className="h-12 w-12 bg-stone-50 rounded-full grid place-items-center mx-auto mb-4">
              <Icon.Calendar className="h-6 w-6 text-stone-400" />
            </div>
            <div className="text-stone-900 font-medium">No reservations found</div>
            <p className="text-stone-500 text-sm mt-1 mb-6">You haven't made any bookings yet.</p>
            <button onClick={onBack} className="bg-stone-900 text-white px-6 py-3 rounded-full text-sm hover:bg-stone-800 transition">
              Explore Suites
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {myBookings.map(b => (
              <div key={b.id} className="bg-white rounded-3xl border border-stone-200 p-6 md:p-8 flex flex-col md:flex-row gap-8 hover:shadow-md transition">
                <div className="md:w-1/3">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">Confirmation</div>
                  <div className="font-mono text-lg font-bold text-stone-900">{b.confirmation}</div>
                  <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold tracking-widest uppercase">
                    {b.status.replace(/_/g, ' ')}
                  </div>
                </div>
                
                <div className="flex-1 grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">Suite</div>
                    <div className="font-serif text-xl">{b.roomName}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">Guests</div>
                    <div className="text-sm font-medium">{b.guests} Persons</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">Dates</div>
                    <div className="text-sm font-medium">
                      {new Date(b.checkIn).toLocaleDateString()} — {new Date(b.checkOut).toLocaleDateString()}
                    </div>
                    <div className="text-[10px] text-stone-500">{b.nights} Nights</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-400">Total Paid</div>
                    <div className="text-lg font-serif">${b.total.toLocaleString()}</div>
                    <div className="text-[10px] text-stone-500 uppercase">{b.paymentMethod}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
