import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const Icon = {
  Search: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
  ),
  Arrow: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M5 12h14" /><path d="m13 5 7 7-7 7" /></svg>
  ),
  Calendar: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18" /><path d="M8 3v4M16 3v4" /></svg>
  ),
  User: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M20 21a8 8 0 0 0-16 0" /><circle cx="12" cy="7" r="4" /></svg>
  ),
  Bed: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M3 18V6" /><path d="M3 12h18v6" /><circle cx="8" cy="11" r="2" /></svg>
  ),
  Bath: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3Z" /><path d="M6 12V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2" /><path d="M4 19l-1 2M20 19l1 2" /></svg>
  ),
  Star: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} fill="currentColor" stroke="none" viewBox="0 0 24 24" {...p}>
      <path d="M12 2.5l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.8l1.6-6.8L2.2 9.4l6.9-.6L12 2.5z" />
    </svg>
  ),
  Wifi: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M2 9a17 17 0 0 1 20 0" /><path d="M5 12.5a12 12 0 0 1 14 0" /><path d="M8.5 16a7 7 0 0 1 7 0" /><circle cx="12" cy="19" r="1" /></svg>
  ),
  Shield: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /></svg>
  ),
  Bolt: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
  ),
  Sparkle: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></svg>
  ),
  Check: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="m5 12 5 5L20 7" /></svg>
  ),
  Close: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
  ),
  Plus: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
  ),
  Minus: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M5 12h14" /></svg>
  ),
  Card: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /><path d="M6 15h4" /></svg>
  ),
  Building: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-4h4v4" /></svg>
  ),
  Money: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></svg>
  ),
  Door: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17" /><path d="M3 21h18" /><circle cx="15" cy="12" r=".8" fill="currentColor" /></svg>
  ),
  Chart: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><path d="M4 20V4M4 20h16" /><path d="M8 16v-5M13 16V8M18 16v-8" /></svg>
  ),
  Dots: (p: SVGProps<SVGSVGElement>) => (
    <svg {...base} {...p}><circle cx="5" cy="12" r="1.4" fill="currentColor" /><circle cx="12" cy="12" r="1.4" fill="currentColor" /><circle cx="19" cy="12" r="1.4" fill="currentColor" /></svg>
  ),
};
