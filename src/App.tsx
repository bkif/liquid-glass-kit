import { useState } from "react";
import { GlassFilterDefs } from "./components/GlassFilterDefs";
import { GlassCard, GlassDock, GlassPill } from "./components/GlassSurface";

export default function App() {
  const [scale, setScale] = useState(14);
  const [frequency, setFrequency] = useState(0.018);
  const [blurPx, setBlurPx] = useState(16);
  const [copied, setCopied] = useState(false);

  const jsxSnippet = `<GlassCard blurPx={${blurPx}}>\n  <h2>Refractive Surface</h2>\n</GlassCard>`;

  const handleCopy = async () => {
    await navigator.clipboard?.writeText(jsxSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-950 to-cyan-950 p-6">
      <GlassFilterDefs scale={scale} frequency={frequency} />

      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-cyan-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl space-y-6">
        <GlassCard blurPx={blurPx}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-xl font-bold text-white">Liquid Glass Kit</h1>
              <p className="text-xs text-slate-300">
                SVG feTurbulence + feDisplacementMap Refractive Surfaces
              </p>
            </div>
            <GlassPill blurPx={blurPx}>React 19 + SVG</GlassPill>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <label className="block text-xs text-slate-200">
              Refraction Scale ({scale})
              <input
                type="range"
                min={0}
                max={40}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="mt-1 w-full accent-cyan-400"
              />
            </label>
            <label className="block text-xs text-slate-200">
              Noise Frequency ({frequency.toFixed(3)})
              <input
                type="range"
                min={0.005}
                max={0.05}
                step={0.001}
                value={frequency}
                onChange={(e) => setFrequency(Number(e.target.value))}
                className="mt-1 w-full accent-cyan-400"
              />
            </label>
            <label className="block text-xs text-slate-200">
              Backdrop Blur ({blurPx}px)
              <input
                type="range"
                min={0}
                max={32}
                value={blurPx}
                onChange={(e) => setBlurPx(Number(e.target.value))}
                className="mt-1 w-full accent-cyan-400"
              />
            </label>
          </div>
        </GlassCard>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <GlassDock blurPx={blurPx}>
            <GlassPill blurPx={blurPx}>GlassCard</GlassPill>
            <GlassPill blurPx={blurPx}>GlassDock</GlassPill>
            <GlassPill blurPx={blurPx}>GlassPill</GlassPill>
          </GlassDock>

          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            {copied ? "Copied JSX!" : "Copy JSX"}
          </button>
        </div>
      </div>
    </div>
  );
}
