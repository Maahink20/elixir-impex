import React from "react";
import CherryPetalsCanvas from "./CherryPetalsCanvas";
import useScrollVelocity from "./useScrollVelocity";

export function CherryHero({
  title = "Cherry Tree",
  subtitle = "A scroll-driven cinematic WebGL experience",
  quote = "Petals drift on the unseen wind.",
  children,
}) {
  const velocity = useScrollVelocity();
  const skew = Math.max(-10, Math.min(10, velocity * 0.15));

  return (
    <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-[#0c0d10] flex items-center justify-center text-white select-none">
      {/* Background WebGL Petal Storm */}
      <div className="absolute inset-0 z-0">
        <CherryPetalsCanvas count={380} opacity={0.92} />
      </div>

      {/* Subtle Radial Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(circle at center, transparent 30%, rgba(12, 13, 16, 0.75) 100%)",
        }}
      />

      {/* Hero Content with Velocity Reactive Skew */}
      <div
        className="relative z-20 text-center max-w-4xl px-6 transition-transform duration-75 will-change-transform"
        style={{ transform: `skewY(${skew}deg)` }}
      >
        <span className="inline-block text-xs uppercase tracking-[0.35em] text-[#f4b6c2] font-mono mb-4">
          Prologue 01
        </span>
        <h1 className="text-5xl md:text-8xl font-serif font-light tracking-tight text-white mb-6 drop-shadow-lg">
          {title}
        </h1>
        <p className="text-base md:text-xl text-[#fbebf0] font-light max-w-xl mx-auto leading-relaxed mb-8 opacity-90">
          {subtitle}
        </p>
        <p className="text-xs uppercase tracking-widest text-gray-400 font-mono italic">
          — {quote}
        </p>

        {children && <div className="mt-8">{children}</div>}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none opacity-60">
        <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-mono">
          Scroll Down
        </span>
        <div className="w-[1px] h-6 bg-gradient-to-b from-[#f4b6c2] to-transparent animate-pulse" />
      </div>
    </section>
  );
}

export default CherryHero;
