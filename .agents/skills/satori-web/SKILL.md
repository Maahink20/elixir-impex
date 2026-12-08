---
name: satori-web
description: Interactive 3D web experience combining floating distorted wireframe geometry (MeshDistortMaterial, Float, Icosahedron), spherical shell particle starfields, and automatic GSAP ScrollTrigger staggered entrance animations.
---

# Satori-Web Interactive 3D & Scroll Architecture Skill

This skill documents the architectural patterns, Three.js shaders, and GSAP scroll hooks from **Satori-Web** (`NoesisNous/Satori-web`), a modern interactive 3D web experience built with React 19, React Three Fiber, and GSAP ScrollTrigger.

Origin Reference Repository: [NoesisNous/Satori-web](https://github.com/NoesisNous/Satori-web)

---

## 1. Architectural Highlights

1. **Floating Quantum Core & Starfield:**
   - **Spherical Shell Starfield:** High-density particle cloud distributed mathematically along spherical coordinates (`r * sin(phi) * cos(theta)`).
   - **Kinetic Wireframe Mesh:** Distorting icosahedron using `@react-three/drei`'s `MeshDistortMaterial` (`distort={0.38}`, `speed={1.6}`, `roughness={0.15}`, `metalness={0.9}`) floating organically inside a physics `<Float>` envelope.
   - **Pointer Rotation Decoupling:** Pointer coordinates tilt the floating core smoothly without triggering component re-renders.
2. **Automatic Staggered Scroll-Reveal Engine:**
   - Universal `useReveal()` hook detecting any DOM node with `.reveal` and animating it into view using GSAP `ScrollTrigger` with `once: true`.
3. **Data-Driven Decoupled Architecture:**
   - Separation of 3D Canvas, UI layout, and data manifests for rapid rebranding.

---

## 2. Spherical Shell Particle Starfield

Generating uniformly distributed spherical particles with natural depth:

```jsx
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

export function Starfield({ count = 2200, color = "#5fd6ff" }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.022}
        sizeAttenuation
        depthWrite={false}
        opacity={0.85}
      />
    </Points>
  );
}
```

---

## 3. Organic Distorted Core with Float & Pointer Tilt

Combining procedural noise displacement with pointer tracking:

```jsx
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei';

export function DistortedCore({ mouse }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.15 + (mouse.current?.x || 0) * 0.4;
    ref.current.rotation.x = t * 0.1 + (mouse.current?.y || 0) * 0.3;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={ref} args={[1.5, 6]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#2ee6d6"
          emissive="#1b6cff"
          emissiveIntensity={0.35}
          roughness={0.15}
          metalness={0.9}
          distort={0.38}
          speed={1.6}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
}
```

---

## 4. Universal `useReveal` Hook

Animates all `.reveal` DOM elements across the page with GSAP ScrollTrigger:

```javascript
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useReveal() {
  useEffect(() => {
    const els = gsap.utils.toArray('.reveal');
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
  }, []);
}
```

---

## 5. Best Practices

- **Layering Background Canvas:** Set the 3D Canvas wrapper to `position: fixed; inset: 0; z-index: 0; pointer-events: auto;` so mouse movements register across the entire window while HTML elements reside at `z-index: 10+`.
- **Additive Lights:** Use dual complementary point lights (e.g. `#4f8cff` and `#8b5cf6`) to produce rich specular highlights on emissive wireframe geometry.
