import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clamp, motionState } from './motionState';

gsap.registerPlugin(ScrollTrigger);

function writeScrollState(scroll, progress, velocity, direction) {
  motionState.scroll = scroll;
  motionState.progress = clamp(progress);
  motionState.velocity = velocity;
  motionState.direction = direction || motionState.direction;

  const root = document.documentElement;
  root.style.setProperty('--page-progress', motionState.progress.toFixed(4));
  root.style.setProperty('--scroll-velocity', Math.min(Math.abs(velocity), 40).toFixed(2));
  root.dataset.scrollDirection = direction < 0 ? 'up' : 'down';
}

export function SmoothScroll({ children }) {
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionState.reducedMotion = reducedMotionQuery.matches;

    const onPointerMove = (event) => {
      motionState.pointerX = (event.clientX / window.innerWidth) * 2 - 1;
      motionState.pointerY = (event.clientY / window.innerHeight) * 2 - 1;
      motionState.pointerClientX = event.clientX;
      motionState.pointerClientY = event.clientY;
      motionState.pointerActive = event.pointerType !== 'touch';
    };

    const onPointerLeave = () => {
      motionState.pointerActive = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onPointerLeave);

    if (reducedMotionQuery.matches) {
      const onNativeScroll = () => {
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        writeScrollState(window.scrollY, limit > 0 ? window.scrollY / limit : 0, 0, 1);
        ScrollTrigger.update();
      };

      onNativeScroll();
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      ScrollTrigger.refresh();

      return () => {
        window.removeEventListener('scroll', onNativeScroll);
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement.removeEventListener('mouseleave', onPointerLeave);
      };
    }

    const lenis = new Lenis({
      anchors: { offset: -76 },
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.05,
      wheelMultiplier: 0.9,
    });

    const onLenisScroll = () => {
      writeScrollState(lenis.scroll, lenis.progress, lenis.velocity, lenis.direction);
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return children;
}

export default SmoothScroll;
