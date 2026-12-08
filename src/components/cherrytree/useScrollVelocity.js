import { useState, useEffect } from "react";

export function useScrollVelocity(decay = 0.92) {
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let currentVel = 0;
    let animId;

    const onScroll = () => {
      const now = performance.now();
      const deltaT = Math.max(1, now - lastTime);
      const deltaY = window.scrollY - lastY;
      const rawVel = (deltaY / deltaT) * 16.6;

      currentVel = Math.max(-40, Math.min(40, rawVel));
      lastY = window.scrollY;
      lastTime = now;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const loop = () => {
      currentVel *= decay;
      if (Math.abs(currentVel) < 0.01) currentVel = 0;
      setVelocity(currentVel);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animId);
    };
  }, [decay]);

  return velocity;
}

export default useScrollVelocity;
