import { useState } from "react";
import { useAuth } from "./AuthContext";
import { TESTIMONIALS } from "./data";
import { Icon } from "./icons";

/* ---------- shared primitives ---------- */
function Nav({ onAdmin }: { onAdmin: () => void }) {
  const { isAuthenticated, user } = useAuth();

  return (
    <nav className="absolute top-0 left-0 right-0 z-30 px-6 md:px-12 py-6 flex items-center justify-between text-white">
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full border border-white/70 grid place-items-center">
          <span className="font-serif text-sm">M</span>
        </div>
        <div className="leading-tight">
          <div className="font-serif text-lg tracking-wide">Meridian Crest</div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-white/70">Hotel & Suites</div>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-10 text-sm text-white/80">
        <button onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white transition">Story</button>
        <button onClick={() => document.getElementById("experiences")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white transition">Experiences</button>
        <button 
          onClick={() => {
            const ev = new CustomEvent("go-account");
            window.dispatchEvent(ev);
          }} 
          className="hover:text-white transition"
        >
          {isAuthenticated ? `Hello, ${user?.firstName}` : "Sign In"}
        </button>
        <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="hover:text-white transition">Contact</button>
      </div>
      <button onClick={onAdmin} className="text-xs tracking-[0.2em] uppercase border border-white/40 rounded-full px-4 py-2 hover:bg-white hover:text-black transition">
        Staff Portal
      </button>
    </nav>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-stone-600">
      <span className="h-px w-6 bg-stone-400" />
      {children}
    </span>
  );
}

/* ---------- landing ---------- */
function Landing({
  onSearch,
  onBrowseAll,
}: {
  onSearch: (s: { checkIn: string; checkOut: string; guests: number }) => void;
  onBrowseAll: () => void;
}) {
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  const in3 = new Date(today.getTime() + 3 * 86400000);
  const iso = (d: Date) => d.toISOString().slice(0, 10);

  const [checkIn, setCheckIn] = useState(iso(tomorrow));
  const [checkOut, setCheckOut] = useState(iso(in3));
  const [guests, setGuests] = useState(2);

  function submitSearch() {
    onSearch({ checkIn, checkOut, guests });
  }

  return (
    <div>
      {/* HERO — full viewport */}
      <section className="relative min-h-screen w-full overflow-hidden text-white">
        <img src="/hero.jpg" alt="The Meridian Crest lobby" className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

        <Nav onAdmin={() => {
          const ev = new CustomEvent("go-admin");
          window.dispatchEvent(ev);
        }} />

        <div className="relative z-10 min-h-screen flex flex-col justify-end pb-40 px-6 md:px-12 max-w-7xl mx-auto">
          <span className="text-[11px] tracking-[0.3em] uppercase text-white/80">
            Aspen, Colorado · Est. 1987
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.02] mt-6 max-w-4xl">
            Where timeless luxury <br /> meets modern comfort.
          </h1>
          <p className="mt-6 max-w-xl text-white/80 text-lg">
            A boutique sanctuary in the heart of the Rockies. Twenty suites, one mountain,
            and a staff that remembers how you take your coffee.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button onClick={onBrowseAll}
              className="text-xs tracking-[0.25em] uppercase border border-white/60 rounded-full px-6 py-3 hover:bg-white hover:text-black transition">
              Explore all suites
            </button>
          </div>
        </div>

        {/* floating search bar pinned at bottom of hero */}
        <div className="absolute left-1/2 bottom-8 md:bottom-10 -translate-x-1/2 z-20 w-[94%] max-w-5xl">
          <div className="bg-white rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] p-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-stone-900">
            <Field label="Check-in">
              <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                className="w-full bg-transparent text-sm font-medium focus:outline-none" />
            </Field>
            <Field label="Check-out">
              <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                className="w-full bg-transparent text-sm font-medium focus:outline-none" />
            </Field>
            <Field label="Guests">
              <div className="flex items-center gap-3">
                <button onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="h-7 w-7 rounded-full border border-stone-300 grid place-items-center hover:bg-stone-100">
                  <Icon.Minus className="h-3 w-3" />
                </button>
                <span className="text-sm font-medium w-5 text-center">{guests}</span>
                <button onClick={() => setGuests((g) => Math.min(6, g + 1))}
                  className="h-7 w-7 rounded-full border border-stone-300 grid place-items-center hover:bg-stone-100">
                  <Icon.Plus className="h-3 w-3" />
                </button>
              </div>
            </Field>
            <button onClick={submitSearch}
              className="group bg-stone-900 hover:bg-stone-800 text-white rounded-xl px-5 py-3.5 flex items-center justify-center gap-2 text-sm font-medium transition">
              <Icon.Search className="h-4 w-4" />
              Search Availability
              <Icon.Arrow className="h-4 w-4 group-hover:translate-x-0.5 transition" />
            </button>
          </div>
        </div>
      </section>

      {/* property highlights */}
      <section id="story" className="pt-36 md:pt-44 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 mb-14">
          <div>
            <Pill>
              <span>The Meridian Crest</span>
            </Pill>
            <h2 className="font-serif text-4xl md:text-5xl mt-4 leading-tight">
              A mountain lodge, reconsidered.
            </h2>
          </div>
          <p className="text-stone-600 leading-relaxed">
            We built The Crest around a simple idea: that the finest hotels feel less like hotels
            and more like a beautifully appointed friend's home — one that happens to sit
            at 8,000 feet, with a dedicated concierge and a 2,000-bottle cellar.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: <Icon.Bolt className="h-5 w-5" />, t: "24/7 Uninterrupted Power", s: "Quiet backup generation." },
            { icon: <Icon.Wifi className="h-5 w-5" />, t: "Fiber Internet", s: "500 Mbps throughout the property." },
            { icon: <Icon.Shield className="h-5 w-5" />, t: "Maximum Security", s: "Keycard access, staff on watch." },
            { icon: <Icon.Sparkle className="h-5 w-5" />, t: "Twice-daily Service", s: "Discreet housekeeping, turndown on request." },
          ].map((f) => (
            <div key={f.t} className="flex flex-col gap-2">
              <div className="h-10 w-10 rounded-full border border-stone-300 grid place-items-center text-stone-700">{f.icon}</div>
              <div className="font-medium mt-2">{f.t}</div>
              <div className="text-sm text-stone-500">{f.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Suite categories — 3-tier showcase linking to the suites page */}
      <section id="experiences" className="px-6 md:px-12 pb-24 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-10 mt-14">
          <div>
            <Pill>Three Tiers</Pill>
            <h2 className="font-serif text-4xl md:text-5xl mt-3">Choose your mountain.</h2>
          </div>
          <button onClick={onBrowseAll}
            className="hidden md:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-900 hover:gap-3 transition-all">
            Browse all 20 suites <Icon.Arrow className="h-3 w-3" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { name: "Deluxe Rooms", price: 180, count: 8, img: "/deluxe.jpg",
              blurb: "Eight refined chambers, each with its own character and aspect." },
            { name: "Executive Suites", price: 320, count: 7, img: "/executive.jpg",
              blurb: "Separate lounges and kitchenettes — designed for longer stays." },
            { name: "Penthouse Collection", price: 650, count: 5, img: "/penthouse-1.jpg",
              blurb: "Five top-floor sanctuaries with panoramic glass and private butlers." },
          ].map((c) => (
            <button key={c.name} onClick={onBrowseAll}
              className="group text-left bg-white rounded-3xl overflow-hidden border border-stone-200 hover:shadow-xl transition">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
              </div>
              <div className="p-6">
                <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500">{c.count} suites</div>
                <h3 className="font-serif text-2xl mt-1">{c.name}</h3>
                <p className="text-sm text-stone-500 mt-2">{c.blurb}</p>
                <div className="mt-6 pt-5 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="font-serif text-2xl">${c.price}</span>
                    <span className="text-xs text-stone-500"> / night from</span>
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-stone-900 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Explore <Icon.Arrow className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button onClick={onBrowseAll}
            className="md:hidden text-xs uppercase tracking-[0.25em] border border-stone-900 rounded-full px-6 py-3 hover:bg-stone-900 hover:text-white transition">
            Browse all 20 suites
          </button>
        </div>
      </section>

      {/* testimonial strip */}
      <section className="bg-stone-900 text-stone-100 py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_2fr] gap-12">
          <div>
            <Pill><span className="text-stone-400">In their words</span></Pill>
            <h2 className="font-serif text-4xl mt-4 leading-tight">
              Trusted by travelers who notice the details.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="border-l border-stone-700 pl-6">
                <div className="flex gap-0.5 text-amber-400 mb-3">
                  {[...Array(5)].map((_, i) => <Icon.Star key={i} className="h-3.5 w-3.5" />)}
                </div>
                <p className="text-stone-200 leading-relaxed">"{t.text}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-stone-700 grid place-items-center text-xs font-medium">{t.initials}</div>
                  <div>
                    <div className="text-sm">{t.name}</div>
                    <div className="text-xs text-stone-500">{t.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="px-6 md:px-12 py-14 bg-[#f7f4ee] border-t border-stone-200">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-sm text-stone-500">
          <div>
            <div className="font-serif text-xl text-stone-900">The Meridian Crest</div>
            <div className="mt-1">611 Alpine Way, Aspen, CO 81611</div>
            <div className="text-xs text-stone-400 mt-4 italic">"Where timeless luxury meets modern comfort."</div>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-stone-700 mb-3">Reservations</div>
            <div>+234 905 940 5621</div>
            <div>okaforrichard76@gmail.com</div>
          </div>
          <div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-stone-700 mb-3">Concierge</div>
            <div>concierge@meridiancrest.com</div>
            <div>+1 970 555 0144</div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-stone-200 text-xs text-stone-400 flex flex-col md:flex-row justify-between gap-2">
          <div>© {new Date().getFullYear()} The Meridian Crest Hotel & Suites. All rights reserved.</div>
          <div>Privacy · Terms · Accessibility</div>
        </div>
      </footer>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="px-4 py-2 rounded-xl border border-stone-200 md:border-transparent md:border-r md:border-stone-200 md:last:border-r-0">
      <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mb-1">{label}</div>
      {children}
    </div>
  );
}

export default Landing;
