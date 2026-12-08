---
name: lattice-drift
description: High-performance scroll-reactive 3D architecture combining Lenis smooth scrolling, GSAP ScrollTrigger, a zero-render mutable motionState pipeline, and Three.js InstancedMesh geometry for deep interactive WebGL web experiences.
---

# Lattice Drift 3D Animation & Motion Skill

This skill documents the architecture, patterns, and component implementations from **Lattice Drift** (`Kavtuai/lattice-drift`), an open-source scroll study built around one continuous visual field where wheel velocity drives 3D motion, pointer coordinates shift depth, and WebGL renders with zero React re-render overhead.

Origin Reference Repository: [Kavtuai/lattice-drift](https://github.com/Kavtuai/lattice-drift)

---

## 1. High-Performance Motion Pipeline

Traditional React 3D setups often store scroll or pointer positions in component state, causing 60-120 re-renders per second. Lattice Drift decouples input from React using a lightweight mutable singleton:

```text
Pointer + Wheel Input
       │
       ▼
 ┌───────────┐      gsap.ticker       ┌──────────────────────┐
 │   Lenis   │ ────────────────────►  │ GSAP ScrollTrigger   │
 └─────┬─────┘                        └──────────┬───────────┘
       │ writeScrollState                        │ pinned rails & reveals
       ▼                                         ▼
 ┌───────────────────────────────────────────────────────────┐
 │                       motionState                         │
 │   (mutable singleton: scroll, velocity, progress, pointer)│
 └─────────────────────────────┬─────────────────────────────┘
                               │ direct synchronous reads
                               ▼
 ┌───────────────────────────────────────────────────────────┐
 │               Three.js RAF Render Loop                    │
 │               (InstancedMesh matrix updates)              │
 └───────────────────────────────────────────────────────────┘
```

---

## 2. Shared Mutable `motionState`

Store frame inputs in a raw JavaScript object:

```javascript
// motionState.js
export const motionState = {
  scroll: 0,
  progress: 0,
  velocity: 0,
  direction: 1,
  pointerX: 0,
  pointerY: 0,
  pointerClientX: 0,
  pointerClientY: 0,
  pointerActive: false,
  reducedMotion: false,
};

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function wrap(value, min, max) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}
```

---

## 3. SmoothScroll Provider: Lenis + GSAP Integration

Synchronize Lenis with GSAP's ticker and update CSS variables for CSS-driven transitions:

```jsx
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

    const onPointerMove = (e) => {
      motionState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      motionState.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      motionState.pointerClientX = e.clientX;
      motionState.pointerClientY = e.clientY;
      motionState.pointerActive = e.pointerType !== 'touch';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    if (reducedMotionQuery.matches) {
      const onNative = () => {
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        writeScrollState(window.scrollY, limit > 0 ? window.scrollY / limit : 0, 0, 1);
        ScrollTrigger.update();
      };
      window.addEventListener('scroll', onNative, { passive: true });
      return () => window.removeEventListener('scroll', onNative);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.05,
      wheelMultiplier: 0.9,
    });

    lenis.on('scroll', () => {
      writeScrollState(lenis.scroll, lenis.progress, lenis.velocity, lenis.direction);
      ScrollTrigger.update();
    });

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return children;
}
```

---

## 4. Three.js InstancedMesh with Coordinate Wrapping

Render dozens or hundreds of geometric shards in a single GPU draw call using `InstancedMesh`. As the camera moves or the user scrolls, wrap geometry positions infinitely:

```javascript
// Seeded pseudo-random generator
function seededRandom(seed) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

// In render loop:
const zOffset = motionState.scroll * 0.015;
shards.forEach((shard, i) => {
  dummy.position.set(
    shard.x + Math.sin(clockTime * 0.5 + shard.phase) * 0.3,
    shard.y + Math.cos(clockTime * 0.4 + shard.phase) * 0.2,
    wrap(shard.z - zOffset, -30, 20) // Infinite coordinate wrap
  );
  dummy.rotation.set(
    shard.spin * clockTime,
    shard.spin * 0.7 * clockTime,
    0
  );
  dummy.scale.setScalar(shard.scale);
  dummy.updateMatrix();
  instancedMesh.setMatrixAt(i, dummy.matrix);
});
instancedMesh.instanceMatrix.needsUpdate = true;
```

---

## 5. Pinned Horizontal Chapter Rail

Use GSAP ScrollTrigger to pin a section and translate a wide horizontal container smoothly across vertical scroll distance:

```javascript
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ChapterRail({ chapters }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;
    const track = trackRef.current;
    const totalShift = track.scrollWidth - window.innerWidth;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -totalShift,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${totalShift}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden">
      <div ref={trackRef} className="flex h-full flex-nowrap will-change-transform">
        {chapters.map((ch, idx) => (
          <div key={idx} className="w-screen flex-shrink-0 px-12 flex items-center justify-center">
            {ch}
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

## 6. Performance & Responsive Capping

1. **Pixel Ratio Clamping:**
   ```javascript
   const dpr = Math.min(window.devicePixelRatio, window.innerWidth > 900 ? 1.65 : 1.35);
   renderer.setPixelRatio(dpr);
   ```
2. **Tab Visibility Throttling:**
   Pause rendering loop when document is hidden:
   ```javascript
   document.addEventListener('visibilitychange', () => {
     isPaused = document.hidden;
   });
   ```
3. **Pointer Decoupling:**
   Set `pointer-events: none` on the WebGL canvas so underlying DOM content retains native interaction and accessibility.
