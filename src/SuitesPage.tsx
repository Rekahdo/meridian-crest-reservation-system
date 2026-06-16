import { useMemo, useState } from "react";
import { ROOMS, CATEGORY_META, type Room } from "./data";
import { Icon } from "./icons";

type Filter = "all" | "deluxe" | "executive" | "penthouse";
type Sort = "price-asc" | "price-desc" | "rating-desc" | "name-asc";

function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch { return iso; }
}

function nightsBetween(a: string, b: string) {
  return Math.max(1, Math.round((+new Date(b) - +new Date(a)) / 86400000));
}

export default function SuitesPage({
  checkIn,
  checkOut,
  guests,
  onChangeSearch,
  onSelectRoom,
  onBack,
}: {
  checkIn: string;
  checkOut: string;
  guests: number;
  onChangeSearch: (s: { checkIn: string; checkOut: string; guests: number }) => void;
  onSelectRoom: (r: Room) => void;
  onBack: () => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("price-asc");
  const [maxGuests, setMaxGuests] = useState<number>(guests);

  const nights = nightsBetween(checkIn, checkOut);

  const filtered = useMemo(() => {
    let list = ROOMS.slice();
    if (filter !== "all") list = list.filter((r) => r.category === filter);
    if (maxGuests > 0) list = list.filter((r) => r.maxGuests >= maxGuests);
    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating-desc": list.sort((a, b) => b.rating - a.rating); break;
      case "name-asc": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }, [filter, sort, maxGuests]);

  return (
    <div className="bg-[#f7f4ee] min-h-screen">
      {/* Page header */}
      <section className="relative pt-24 pb-12 px-6 md:px-12 border-b border-stone-200">
        <div className="max-w-7xl mx-auto">
          <button onClick={onBack} className="text-xs tracking-[0.2em] uppercase text-stone-500 hover:text-stone-900 flex items-center gap-2 mb-8">
            <Icon.Arrow className="h-3 w-3 rotate-180" /> Home
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-[11px] tracking-[0.25em] uppercase text-stone-500">Availability</div>
              <h1 className="font-serif text-4xl md:text-5xl mt-2">Our suites</h1>
              <p className="text-stone-500 mt-2 max-w-lg">
                {filtered.length} suites available for {fmtDate(checkIn)} – {fmtDate(checkOut)}
                {` · ${nights} night${nights > 1 ? "s" : ""} · ${maxGuests} guest${maxGuests > 1 ? "s" : ""}`}.
              </p>
            </div>

            {/* inline search edit */}
            <div className="bg-white rounded-2xl border border-stone-200 p-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-stone-900 shadow-sm">
              <div className="px-3 py-1.5 rounded-lg border border-stone-200">
                <div className="text-[10px] uppercase tracking-wider text-stone-500">Check-in</div>
                <input type="date" value={checkIn} onChange={(e) => onChangeSearch({ checkIn: e.target.value, checkOut, guests })}
                  className="w-full bg-transparent text-sm font-medium focus:outline-none" />
              </div>
              <div className="px-3 py-1.5 rounded-lg border border-stone-200">
                <div className="text-[10px] uppercase tracking-wider text-stone-500">Check-out</div>
                <input type="date" value={checkOut} onChange={(e) => onChangeSearch({ checkIn, checkOut: e.target.value, guests })}
                  className="w-full bg-transparent text-sm font-medium focus:outline-none" />
              </div>
              <div className="px-3 py-1.5 rounded-lg border border-stone-200">
                <div className="text-[10px] uppercase tracking-wider text-stone-500">Guests</div>
                <select value={maxGuests} onChange={(e) => {
                  const n = Number(e.target.value);
                  setMaxGuests(n);
                  onChangeSearch({ checkIn, checkOut, guests: n });
                }} className="w-full bg-transparent text-sm font-medium focus:outline-none">
                  {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} guest{n>1?"s":""}</option>)}
                </select>
              </div>
              <div className="grid place-items-center">
                <button className="w-full bg-stone-900 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-stone-800">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters bar */}
      <section className="px-6 md:px-12 py-6 border-b border-stone-200 bg-[#f7f4ee] sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mr-2">Filter</span>
            {(["all","deluxe","executive","penthouse"] as Filter[]).map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`text-xs uppercase tracking-wider px-4 py-2 rounded-full border transition ${
                  filter === f ? "bg-stone-900 text-white border-stone-900" : "bg-white border-stone-200 text-stone-600 hover:border-stone-400"
                }`}>
                {f === "all" ? "All suites" : CATEGORY_META[f].label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-stone-500">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}
              className="text-sm border border-stone-200 rounded-full px-3 py-1.5 bg-white focus:outline-none">
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating-desc">Top rated</option>
              <option value="name-asc">A–Z</option>
            </select>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 py-12">
        <div className="max-w-7xl mx-auto">
          {filtered.length === 0 ? (
            <div className="py-24 text-center text-stone-500">
              No suites match those filters. Try adjusting your dates or guests.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((r) => (
                <SuiteCard key={r.id} room={r} nights={nights} onSelect={onSelectRoom} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function SuiteCard({ room, nights, onSelect }: { room: Room; nights: number; onSelect: (r: Room) => void }) {
  return (
    <button onClick={() => onSelect(room)}
      className="group text-left bg-white rounded-3xl overflow-hidden border border-stone-200 hover:shadow-xl transition flex flex-col">
      <div className="aspect-[4/3] overflow-hidden relative">
        <img src={room.images[0]} alt={room.name}
          className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
        <span className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase bg-white/90 backdrop-blur px-2.5 py-1 rounded-full">
          {CATEGORY_META[room.category].label.replace(/s$/, "")}
        </span>
      </div>
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl">{room.name}</h3>
          <span className="flex items-center gap-1 text-xs text-stone-600">
            <Icon.Star className="h-3 w-3 text-amber-500" /> {room.rating}
          </span>
        </div>
        <p className="text-xs text-stone-500 mt-1 line-clamp-1">{room.tagline}</p>
        <div className="flex items-center gap-3 text-xs text-stone-500 mt-4">
          <span className="flex items-center gap-1"><Icon.User className="h-3 w-3" />{room.maxGuests}</span>
          <span className="flex items-center gap-1"><Icon.Bed className="h-3 w-3" />{room.bedrooms} BR</span>
          <span className="flex items-center gap-1"><Icon.Bath className="h-3 w-3" />{room.bathrooms}</span>
        </div>
        <div className="mt-auto pt-5 mt-4 border-t border-stone-100 flex items-center justify-between">
          <div>
            <span className="font-serif text-xl">${room.price}</span>
            <span className="text-[11px] text-stone-500"> / night</span>
            <div className="text-[10px] text-stone-400">
              ${(room.price * nights).toLocaleString()} for {nights}n
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-900 flex items-center gap-1 group-hover:gap-2 transition-all">
            View <Icon.Arrow className="h-3 w-3" />
          </span>
        </div>
      </div>
    </button>
  );
}
