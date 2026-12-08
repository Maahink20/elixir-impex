import React from 'react';
import QuantumCoreScene from './QuantumCoreScene';
import useReveal from './useReveal';

export function SatoriHero({
  tagline = "Satori 3D Experience",
  headline = "Interactive Quantum Architecture",
  description = "A live WebGL continuous spatial field with floating distorted wireframe geometry, spherical starfields, and scroll-linked camera dynamics.",
  ctaText = "Discover Platform",
  onCtaClick,
}) {
  useReveal();

  return (
    <section className="relative w-full min-h-screen bg-[#07090e] text-white flex items-center justify-center overflow-hidden">
      {/* Background 3D Quantum Scene */}
      <div className="absolute inset-0 z-0">
        <QuantumCoreScene className="w-full h-full" />
      </div>

      {/* Cyber Grid Overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(46, 230, 214, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(46, 230, 214, 0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Dark Radial Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(circle at center, transparent 40%, rgba(7, 9, 14, 0.85) 100%)',
        }}
      />

      {/* Foreground Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <span className="reveal inline-block px-4 py-1.5 rounded-full text-xs font-mono tracking-widest uppercase bg-[#2ee6d6]/10 text-[#2ee6d6] border border-[#2ee6d6]/30 mb-6">
          {tagline}
        </span>

        <h1 className="reveal text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-[#d1f7f4] to-[#2ee6d6] bg-clip-text text-transparent drop-shadow-sm">
          {headline}
        </h1>

        <p className="reveal text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
          {description}
        </p>

        <div className="reveal flex justify-center gap-4">
          <button
            onClick={onCtaClick}
            className="px-8 py-3.5 rounded-xl font-semibold text-sm tracking-wide bg-gradient-to-r from-[#2ee6d6] to-[#1b6cff] text-[#07090e] hover:shadow-[0_0_30px_rgba(46,230,214,0.4)] transition transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {ctaText}
          </button>
        </div>
      </div>
    </section>
  );
}

export default SatoriHero;
