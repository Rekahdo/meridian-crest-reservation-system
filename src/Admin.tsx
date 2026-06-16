import { useState, useMemo } from "react";
import type { Booking } from "./data";
import { Icon } from "./icons";

type Status = Booking["status"];

const STATUS_STYLES: Record<Status, string> = {
  CONFIRMED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  PENDING_HOTEL_PAYMENT: "bg-amber-50 text-amber-700 border-amber-200",
  CHECKED_IN: "bg-sky-50 text-sky-700 border-sky-200",
  COMPLETED: "bg-stone-100 text-stone-600 border-stone-200",
  CANCELLED: "bg-rose-50 text-rose-700 border-rose-200",
};

const STATUS_LABEL: Record<Status, string> = {
  CONFIRMED: "Confirmed",
  PENDING_HOTEL_PAYMENT: "Pending Pay",
  CHECKED_IN: "Checked In",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export default function Admin({
  bookings,
  onUpdate,
  onExit,
}: {
  bookings: Booking[];
  onUpdate: (id: string, status: Status) => void;
  onExit: () => void;
}) {
  const [filter, setFilter] = useState<"ALL" | Status>("ALL");

  const metrics = useMemo(() => {
    const revenue = bookings
      .filter((b) => b.status !== "CANCELLED")
      .reduce((s, b) => s + b.total, 0);
    const checkinsToday = bookings.filter((b) => b.status === "CHECKED_IN").length;
    const occupancyBase = 28; // total keys
    const occupied = bookings.filter(
      (b) => b.status === "CONFIRMED" || b.status === "CHECKED_IN",
    ).length;
    const vacancy = Math.max(0, occupancyBase - occupied);
    return { revenue, checkinsToday, vacancy };
  }, [bookings]);

  const filtered = bookings.filter((b) => filter === "ALL" || b.status === filter);

  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-100 p-6 hidden md:flex flex-col">
        <div className="flex items-center gap-2 mb-12">
          <div className="h-8 w-8 rounded-full border border-white/60 grid place-items-center">
            <span className="font-serif text-sm">M</span>
          </div>
          <div>
            <div className="font-serif">Meridian Crest</div>
            <div className="text-[10px] uppercase tracking-wider text-stone-400">Staff Console</div>
          </div>
        </div>

        <nav className="space-y-1 text-sm">
          {[
            { icon: <Icon.Chart className="h-4 w-4" />, label: "Overview", active: true },
            { icon: <Icon.Door className="h-4 w-4" />, label: "Reservations" },
            { icon: <Icon.Building className="h-4 w-4" />, label: "Rooms" },
            { icon: <Icon.User className="h-4 w-4" />, label: "Guests" },
            { icon: <Icon.Money className="h-4 w-4" />, label: "Finance" },
          ].map((i) => (
            <button
              key={i.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg ${i.active ? "bg-white/10" : "hover:bg-white/5"}`}
            >
              {i.icon}
              {i.label}
            </button>
          ))}
        </nav>

        <button onClick={onExit} className="mt-auto text-xs text-stone-400 hover:text-white text-left">
          ← Exit to site
        </button>
      </aside>

      {/* main */}
      <main className="flex-1 p-6 md:p-10">
        <div className="flex items-start justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-stone-500">Operations</div>
            <h1 className="font-serif text-3xl mt-1">Good morning, Richard.</h1>
            <p className="text-stone-500 text-sm mt-1">Here's what today looks like at The Crest.</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-stone-500">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </div>
          </div>
        </div>

        {/* metric tiles */}
        <div className="grid md:grid-cols-3 gap-5 mb-10">
          <Metric
            icon={<Icon.Money className="h-5 w-5" />}
            label="Total collected revenue"
            value={`$${metrics.revenue.toLocaleString()}`}
            delta="+12.4% vs last week"
            tone="emerald"
          />
          <Metric
            icon={<Icon.Door className="h-5 w-5" />}
            label="Active check-ins today"
            value={`${metrics.checkinsToday}`}
            delta={`${bookings.filter(b=>b.status==="CONFIRMED").length} arriving`}
            tone="sky"
          />
          <Metric
            icon={<Icon.Building className="h-5 w-5" />}
            label="Current vacancy"
            value={`${metrics.vacancy} / 28`}
            delta={`${Math.round((metrics.vacancy / 28) * 100)}% available`}
            tone="stone"
          />
        </div>

        {/* table */}
        <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200">
            <div>
              <h2 className="font-serif text-xl">Reservations</h2>
              <p className="text-xs text-stone-500">{filtered.length} records</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              {(["ALL", "CONFIRMED", "PENDING_HOTEL_PAYMENT", "CHECKED_IN", "COMPLETED", "CANCELLED"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setFilter(s)}
                  className={`text-[11px] uppercase tracking-wider px-3 py-1.5 rounded-full border transition ${
                    filter === s
                      ? "bg-stone-900 text-white border-stone-900"
                      : "bg-white border-stone-200 text-stone-600 hover:border-stone-400"
                  }`}
                >
                  {s === "ALL" ? "All" : STATUS_LABEL[s]}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-50 text-[11px] uppercase tracking-wider text-stone-500">
                <tr>
                  <th className="text-left font-medium px-6 py-3">Guest</th>
                  <th className="text-left font-medium px-6 py-3">Suite</th>
                  <th className="text-left font-medium px-6 py-3">Check-in / Out</th>
                  <th className="text-left font-medium px-6 py-3">Nights</th>
                  <th className="text-left font-medium px-6 py-3">Balance</th>
                  <th className="text-left font-medium px-6 py-3">Status</th>
                  <th className="px-6 py-3" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={b.id} className="border-t border-stone-100 hover:bg-stone-50/60">
                    <td className="px-6 py-4">
                      <div className="font-medium">{b.guestName}</div>
                      <div className="text-xs text-stone-500">{b.email}</div>
                    </td>
                    <td className="px-6 py-4">{b.roomName}</td>
                    <td className="px-6 py-4 text-xs">
                      <div>{new Date(b.checkIn).toLocaleDateString()}</div>
                      <div className="text-stone-400">{new Date(b.checkOut).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">{b.nights}</td>
                    <td className="px-6 py-4 font-medium">${b.total.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[11px] tracking-wider uppercase border rounded-full px-2.5 py-1 ${STATUS_STYLES[b.status]}`}>
                        {STATUS_LABEL[b.status]}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <StatusMenu current={b.status} onChange={(s) => onUpdate(b.id, s)} />
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-16 text-center text-stone-400 text-sm">
                      No reservations in this view.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  delta,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
  tone: "emerald" | "sky" | "stone";
}) {
  const tones: Record<string, string> = {
    emerald: "bg-emerald-50 text-emerald-700",
    sky: "bg-sky-50 text-sky-700",
    stone: "bg-stone-100 text-stone-700",
  };
  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`h-10 w-10 rounded-xl grid place-items-center ${tones[tone]}`}>{icon}</div>
      </div>
      <div className="mt-6 text-xs uppercase tracking-wider text-stone-500">{label}</div>
      <div className="font-serif text-3xl mt-1">{value}</div>
      <div className="text-xs text-stone-500 mt-1">{delta}</div>
    </div>
  );
}

function StatusMenu({ current, onChange }: { current: Status; onChange: (s: Status) => void }) {
  const [open, setOpen] = useState(false);
  const options: Status[] = ["CONFIRMED", "PENDING_HOTEL_PAYMENT", "CHECKED_IN", "COMPLETED", "CANCELLED"];
  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500"
      >
        <Icon.Dots className="h-4 w-4" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-1 z-20 w-44 bg-white rounded-xl border border-stone-200 shadow-lg text-xs overflow-hidden">
            {options.map((o) => (
              <button
                key={o}
                onClick={() => {
                  onChange(o);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-2 hover:bg-stone-50 flex items-center justify-between ${
                  o === current ? "bg-stone-50" : ""
                }`}
              >
                {STATUS_LABEL[o]}
                {o === current && <Icon.Check className="h-3 w-3 text-emerald-600" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
