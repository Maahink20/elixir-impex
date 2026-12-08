---
name: scroll-r3f
description: React Three Fiber (R3F) scroll-driven 3D animation architecture using @react-three/drei (ScrollControls, Scroll, useScroll, Sparkles, Points, useIntersect) and GSAP for interactive scroll-tied WebGL scenes, dynamic camera parallax lerping, particle systems, and layered HTML overlays.
---

# Scroll-Driven React Three Fiber (R3F) Skill

This skill provides patterns, reference architecture, and reusable component implementations for building high-performance, scroll-driven 3D experiences in React using **React Three Fiber (R3F)**, **@react-three/drei**, and **GSAP**.

Origin Reference Repository: [nadjascodejourney/scrollr3fproject](https://github.com/nadjascodejourney/scrollr3fproject)

---

## 1. Core Architecture Overview

A scroll-driven R3F project combines WebGL meshes and HTML content synchronised with browser scroll progress:

```
<Canvas>
  <ambientLight />
  <directionalLight />
  
  {/* Controls overall scroll viewport & pages */}
  <ScrollControls pages={4} damping={0.1} horizontal={false}>
    {/* Section tracking & GSAP scroll synchronization */}
    <ScrollManager section={section} onSectionChange={setSection} />

    {/* 3D Canvas Elements (World Space) */}
    <Scroll>
      <Sparkles />
      <Particles />
      <Objects />
    </Scroll>

    {/* HTML Content (Screen Space synced with scroll) */}
    <Scroll html>
      <HtmlOverlay />
    </Scroll>

    {/* Fixed 3D HUD / Annotations */}
    <Scroll>
      <Overlay />
    </Scroll>
  </ScrollControls>
</Canvas>
```

---

## 2. Dynamic Responsive Camera Parallax (Lerp)

In the root scene or animation manager, link mouse movements to camera coordinates using `THREE.MathUtils.lerp`:

```jsx
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

useFrame(({ mouse, camera }) => {
  // Smooth parallax tracking
  camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 0.5, 0.03);
  camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 0.8, 0.01);
  camera.position.z = THREE.MathUtils.lerp(
    camera.position.z,
    Math.max(4, Math.abs(mouse.x * mouse.y * 8)),
    0.01
  );
  camera.rotation.y = THREE.MathUtils.lerp(
    camera.rotation.y,
    mouse.x * -Math.PI * 0.025,
    0.001
  );
});
```

---

## 3. ScrollManager: Section Snapping & GSAP Sync

Synchronizes `@react-three/drei`'s `useScroll()` with section state and GSAP programmatic scrolling:

```jsx
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { useScroll } from "@react-three/drei";
import { gsap } from "gsap";

export const ScrollManager = ({ section, onSectionChange }) => {
  const scrollData = useScroll();
  const lastScrollPosition = useRef(0);
  const isAnimating = useRef(false);

  // Position fixes for drei scroll container
  if (scrollData?.fill) {
    scrollData.fill.classList.add("top-0", "absolute");
  }

  useEffect(() => {
    if (!scrollData?.el) return;
    gsap.to(scrollData.el, {
      duration: 0.8,
      scrollTop: section * scrollData.el.clientHeight,
      ease: "power2.inOut",
      onStart: () => { isAnimating.current = true; },
      onComplete: () => { isAnimating.current = false; },
    });
  }, [section, scrollData]);

  useFrame(() => {
    if (isAnimating.current || !scrollData) {
      lastScrollPosition.current = scrollData?.scroll?.current || 0;
      return;
    }

    const currentSection = Math.floor(scrollData.scroll.current * scrollData.pages);

    if (scrollData.scroll.current > lastScrollPosition.current && currentSection === 0) {
      onSectionChange(1);
    } else if (
      scrollData.scroll.current < lastScrollPosition.current &&
      scrollData.scroll.current < 1 / scrollData.pages
    ) {
      onSectionChange(0);
    }

    lastScrollPosition.current = scrollData.scroll.current;
  });

  return null;
};
```

---

## 4. Performance: Viewport Visibility Culling with `useIntersect`

Animate only elements currently visible in the frustum using `@react-three/drei`'s `useIntersect`:

```jsx
import { useIntersect } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

export function AnimatedItem({ color, position, children }) {
  const visible = useRef(false);
  const ref = useIntersect((isVisible) => (visible.current = isVisible));
  
  const [xRandom, yRandom] = useMemo(
    () => [(0.5 - Math.random()) * 0.5, (0.5 - Math.random()) * 0.5],
    []
  );

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const elapsed = clock.getElapsedTime();
    ref.current.rotation.x = elapsed * xRandom;
    ref.current.rotation.y = elapsed * yRandom;

    // Smoothly scale up when visible, scale down when out of frame
    const targetScale = visible.current ? 1.5 : 0.2;
    const currentScale = THREE.MathUtils.damp(ref.current.scale.x, targetScale, 5, delta);
    ref.current.scale.setScalar(currentScale);
  });

  return (
    <mesh ref={ref} position={position}>
      {children}
      <meshPhysicalMaterial transparent color={color} roughness={0.2} metalness={0.1} />
    </mesh>
  );
}
```

---

## 5. High-Density Particle Clouds (`Points` & `Point`)

Efficiently render thousands of colored particles across scroll depths:

```jsx
import { Point, Points } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import React from "react";

const PALETTE = ["#673ab7", "#f4b677", "#2196f3", "#4caf50", "#e91e63"];

export const ScrollParticles = ({ count = 3000 }) => {
  const { width, height } = useThree((state) => state.viewport);

  return (
    <Points limit={count}>
      <pointsMaterial size={0.06} vertexColors transparent opacity={0.8} />
      {Array.from({ length: count }).map((_, i) => (
        <Point
          key={i}
          position={[
            (0.5 - Math.random()) * width * 3,
            0.5 * height + Math.random() ** 0.35 * height * -4,
            (0.5 - Math.random()) * 25,
          ]}
          color={PALETTE[i % PALETTE.length]}
        />
      ))}
    </Points>
  );
};
```

---

## 6. Synced HTML Overlays (`<Scroll html>`)

Keep DOM content aligned with scroll depths while allowing standard CSS styling:

```jsx
import React from "react";

export const ScrollHtml = () => {
  return (
    <div className="w-screen pointer-events-none text-center font-sans">
      <section className="h-screen flex items-center justify-center">
        <h1 className="text-5xl font-bold text-gray-900 drop-shadow">Welcome</h1>
      </section>
      <section className="h-screen flex items-center justify-center">
        <h2 className="text-4xl font-semibold text-primary-600">Dynamic 3D On Scroll</h2>
      </section>
      <section className="h-screen flex items-center justify-center">
        <p className="text-2xl text-gray-700">Explore Interactive Products</p>
      </section>
    </div>
  );
};
```

---

## 7. Troubleshooting & Best Practices

1. **Scroll Jitter**:
   - Ensure the canvas container has explicit height (`h-screen` or fixed pixel height).
   - Verify `dpr={[1, 2]}` on `<Canvas>` to balance clarity and GPU load.
2. **React 19 Compatibility**:
   - Use `@react-three/fiber` v8/v9 and `@react-three/drei` v9/v10.
   - Guard against null `ref.current` during unmounts or hot reload in `useIntersect`.
3. **HTML Overlay Interaction**:
   - Apply `pointer-events-none` on outer scroll HTML wrappers and `pointer-events-auto` on clickable buttons/links so clicks can pass through to the 3D canvas when needed.
