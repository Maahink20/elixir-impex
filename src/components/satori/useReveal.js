import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReveal(selector = '.reveal') {
  useEffect(() => {
    const els = gsap.utils.toArray(selector);
    const triggers = els.map((el) =>
      gsap.fromTo(
        el,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    );

    const timer = setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      clearTimeout(timer);
      triggers.forEach((tw) => tw.scrollTrigger && tw.scrollTrigger.kill());
    };
  }, [selector]);
}

export default useReveal;
