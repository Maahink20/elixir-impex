import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_CHAPTERS = [
  {
    number: '01',
    name: 'Velocity',
    tag: 'Motion Smoothing',
    body: 'Input speed is softened before it reaches the 3D scene, retaining natural kinetic momentum without jitter.',
    symbol: '✶',
  },
  {
    number: '02',
    name: 'Horizontal Shift',
    tag: 'Pinned Rail',
    body: 'Vertical scrolling carries the editorial rail sideways, offering horizontal journey within native page scroll.',
    symbol: '⋆˚꩜｡',
  },
  {
    number: '03',
    name: 'Pointer Depth',
    tag: 'Parallax Layering',
    body: 'Pointer coordinates shift camera and 3D instanced geometry at distinct depth rates for natural spatial presence.',
    symbol: '✮⋆˙',
  },
  {
    number: '04',
    name: 'Clean Release',
    tag: 'Accessibility First',
    body: 'Pinned motion terminates seamlessly and hands control back to document flow without trapping scroll or gestures.',
    symbol: '୨ৎ',
  },
];

export function ChapterRail({ chapters = DEFAULT_CHAPTERS }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance() + window.innerHeight * 0.75}`,
          pin: true,
          scrub: 1.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => media.revert();
  }, [chapters]);

  return (
    <section ref={sectionRef} className="relative min-h-screen overflow-hidden bg-[#0d0f10] text-[#f2efe6] py-16">
      <div
        ref={trackRef}
        className="flex h-full flex-col md:flex-row flex-nowrap items-center will-change-transform gap-8 px-6 md:px-20"
      >
        <div className="w-full md:w-[380px] flex-shrink-0">
          <p className="text-xs uppercase tracking-widest text-[#66f8b7] font-mono mb-2">Interactive Study</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Lattice Drift Rail</h2>
          <p className="text-sm text-gray-400">
            Scroll vertically to traverse horizontal chapters smoothly linked to 3D background geometry.
          </p>
        </div>

        {chapters.map((ch, idx) => (
          <div
            key={idx}
            className="w-full md:w-[420px] flex-shrink-0 bg-[#161a1d] border border-white/10 rounded-2xl p-8 backdrop-blur-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-mono text-[#66f8b7]">{ch.number}</span>
                <span className="text-xl text-[#c7b8ff]">{ch.symbol}</span>
              </div>
              <span className="inline-block text-xs uppercase tracking-wider text-gray-400 mb-2">{ch.tag}</span>
              <h3 className="text-2xl font-bold text-white mb-4">{ch.name}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{ch.body}</p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-medium text-[#66f8b7]">
              <span>Explore Section</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ChapterRail;
