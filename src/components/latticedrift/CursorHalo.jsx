import { useEffect, useRef } from 'react';
import { motionState } from './motionState';

export function CursorHalo({ color = '#66f8b7' }) {
  const haloRef = useRef(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo || window.matchMedia('(pointer: coarse)').matches) return;

    let frame = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    const render = () => {
      x += (motionState.pointerClientX - x) * 0.16;
      y += (motionState.pointerClientY - y) * 0.16;
      halo.style.transform = `translate3d(${x - 20}px, ${y - 20}px, 0)`;
      halo.style.opacity = motionState.pointerActive ? '0.7' : '0';
      frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={haloRef}
      className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-50 transition-opacity duration-300 blur-sm"
      style={{
        border: `2px solid ${color}`,
        boxShadow: `0 0 15px ${color}`,
      }}
      aria-hidden="true"
    />
  );
}

export default CursorHalo;
