import { useState } from "react";
import type { Room } from "./data";
import { Icon } from "./icons";

export default function SuiteDetail({
  room,
  checkIn,
  checkOut,
  guests,
  onBack,
  onBook,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  guests: number;
  onBack: () => void;
  onBook: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  const nights = Math.max(
    1,
    Math.round((+new Date(checkOut) - +new Date(checkIn)) / 86400000),
  );
  const total = room.price * nights;

  return (
    <div className="bg-[#f7f4ee] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <button onClick={onBack} className="text-xs tracking-[0.2em] uppercase text-stone-500 hover:text-stone-900 mb-8 flex items-center gap-2">
          <Icon.Arrow className="h-3 w-3 rotate-180" /> Back to suites
        </button>

        <div className="grid lg:grid-cols-[420px_1fr] gap-10">
          {/* LEFT sticky info */}
          <aside className="lg:sticky lg:top-10 self-start">
            <div className="bg-white rounded-3xl border border-stone-200 p-8">
              <div className="text-[11px] tracking-[0.25em] uppercase text-stone-500">
                {room.location}
              </div>
              <h1 className="font-serif text-4xl mt-2">{room.name}</h1>
              <div className="flex items-center gap-2 mt-3 text-sm">
                <Icon.Star className="h-4 w-4 text-amber-500" />
                <span className="font-medium">{room.rating}</span>
                <span className="text-stone-400">·</span>
                <span className="text-stone-500">{room.reviews} reviews</span>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-serif text-5xl">${room.price.toLocaleString()}</span>
                <span className="text-stone-500 text-sm">/ night</span>
              </div>

              {/* capacity icons row */}
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { icon: <Icon.User className="h-5 w-5 mx-auto" />, val: `${room.maxGuests}`, sub: "Guests" },
                  { icon: <Icon.Bed className="h-5 w-5 mx-auto" />, val: `${room.bedrooms}`, sub: "Bedroom" },
                  { icon: <Icon.Bath className="h-5 w-5 mx-auto" />, val: `${room.bathrooms.split(" ")[0]}`, sub: "Bath" },
                ].map((x) => (
                  <div key={x.sub} className="rounded-2xl border border-stone-200 py-4">
                    {x.icon}
                    <div className="text-sm font-medium mt-2">{x.val}</div>
                    <div className="text-[10px] uppercase tracking-wider text-stone-500">{x.sub}</div>
                  </div>
                ))}
              </div>

              {/* book */}
              <div className="mt-6 p-4 rounded-2xl bg-stone-50 border border-stone-200 text-sm">
                <div className="flex justify-between text-stone-500 text-xs">
                  <span>{new Date(checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric" })} – {new Date(checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  <span>{nights} night{nights > 1 ? "s" : ""}</span>
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-stone-500">{guests} guest{guests > 1 ? "s" : ""}</span>
                  <span className="font-serif text-lg">${total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={onBook}
                className="mt-5 w-full bg-stone-900 hover:bg-stone-800 text-white rounded-2xl py-4 font-medium tracking-wide flex items-center justify-center gap-2 transition"
              >
                Check Availability / Book Now
                <Icon.Arrow className="h-4 w-4" />
              </button>

              <div className="mt-5 text-center text-xs text-stone-500">
                You won't be charged yet
              </div>
            </div>

            {/* description */}
            <div className="mt-8">
              <h3 className="font-serif text-xl mb-2">About this suite</h3>
              <p className={`text-sm text-stone-600 leading-relaxed ${expanded ? "" : "line-clamp-3"}`}>
                {room.description}
              </p>
              <button
                onClick={() => setExpanded((v) => !v)}
                className="mt-2 text-sm underline underline-offset-4 decoration-stone-400 hover:decoration-stone-900"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            </div>

            {/* 2-col features */}
            <div className="mt-8">
              <h3 className="font-serif text-xl mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                {room.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 text-stone-700">
                    <Icon.Arrow className="h-3.5 w-3.5 text-stone-400" />
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* reviews */}
            <div className="mt-10">
              <div className="flex items-center gap-2 mb-5">
                <Icon.Star className="h-4 w-4 text-amber-500" />
                <span className="font-medium">{room.rating}</span>
                <span className="text-stone-400">·</span>
                <span className="text-stone-500 text-sm">{room.reviews} reviews</span>
              </div>

              <div className="grid grid-cols-1 gap-5">
                {[
                  { n: "Eleanor W.", i: "EW", d: "2 weeks ago", t: "Impeccably designed. The bed linen alone is worth the trip. We slept better here than at home." },
                  { n: "James P.", i: "JP", d: "1 month ago", t: "Check-in was effortless. The staff remembered our names by dinner on night one. Truly a cut above." },
                ].map((r) => (
                  <div key={r.n} className="flex gap-3">
                    <div className="h-10 w-10 rounded-full bg-stone-900 text-white grid place-items-center text-xs font-medium flex-shrink-0">
                      {r.i}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{r.n}</span>
                        <span className="text-xs text-stone-400">·</span>
                        <span className="text-xs text-stone-500">{r.d}</span>
                      </div>
                      <p className="text-sm text-stone-600 mt-1">{r.t}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT asymmetrical gallery */}
          <section>
            <div className="grid grid-cols-4 grid-rows-[2fr_1fr] gap-4 h-[640px]">
              <div className="col-span-4 row-span-1 rounded-3xl overflow-hidden">
                <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
              </div>
              <div className="col-span-2 rounded-3xl overflow-hidden">
                <img src={room.images[1]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="col-span-2 rounded-3xl overflow-hidden">
                <img src={room.images[2]} alt="" className="w-full h-full object-cover" />
              </div>
            </div>

            {/* long-form info */}
            <div className="mt-14 grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="font-serif text-2xl mb-3">The layout</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {room.bedrooms} Bedroom{room.bedrooms > 1 ? "s" : ""} · {room.bathrooms}.
                  Floor-to-ceiling glass, hand-finished millwork, and heated travertine floors
                  throughout.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl mb-3">House rules</h3>
                <ul className="text-sm text-stone-600 space-y-2">
                  <li>· Check-in after 3:00 PM</li>
                  <li>· Check-out before 11:00 AM</li>
                  <li>· No smoking · No parties</li>
                  <li>· Pets welcome on request</li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
