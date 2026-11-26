import type { ReactNode } from "react";

interface SurfaceProps {
  children: ReactNode;
  blurPx?: number;
  filterId?: string;
  className?: string;
}

export function GlassCard({
  children,
  blurPx = 16,
  filterId = "liquid-glass-filter",
  className = "",
}: SurfaceProps) {
  return (
    <div
      style={{
        backdropFilter: `blur(${blurPx}px)`,
        filter: `url(#${filterId})`,
      }}
      className={`rounded-2xl border border-white/25 bg-white/10 p-6 shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
}

export function GlassDock({
  children,
  blurPx = 18,
  filterId = "liquid-glass-filter",
  className = "",
}: SurfaceProps) {
  return (
    <div
      style={{
        backdropFilter: `blur(${blurPx}px)`,
        filter: `url(#${filterId})`,
      }}
      className={`inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 shadow-xl ${className}`}
    >
      {children}
    </div>
  );
}

export function GlassPill({
  children,
  blurPx = 12,
  filterId = "liquid-glass-filter",
  className = "",
}: SurfaceProps) {
  return (
    <span
      style={{
        backdropFilter: `blur(${blurPx}px)`,
        filter: `url(#${filterId})`,
      }}
      className={`inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-medium text-white ${className}`}
    >
      {children}
    </span>
  );
}
