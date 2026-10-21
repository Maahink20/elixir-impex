import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Simple physics-like pill simulation (lightweight custom solver)
const makePillGeometry = (type) => {
  if (type === 'capsule') {
    const geo = new THREE.CapsuleGeometry(0.16, 0.48, 8, 16);
    return geo;
  }
  // tablet
  return new THREE.SphereGeometry(0.18, 16, 16);
};

const PILL_COLORS = [0x3A9DD5, 0x4F9D74, 0xF0A43A, 0xD94B45, 0xF5F5F0];

const Pill = ({ pill, meshRef }) => {
  const mat = new THREE.MeshStandardMaterial({ color: pill.color, roughness: 0.28, metalness: 0 });
  return (
    <mesh ref={meshRef} geometry={pill.geometry} material={mat} castShadow receiveShadow />
  );
};

const PillSystem = ({ scrollYProgress, reducedMotion }) => {
  const group = useRef();

  // Device-aware counts
  const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 18 : 40;

  const pills = useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      const type = Math.random() > 0.45 ? 'capsule' : 'tablet';
      const geometry = makePillGeometry(type);
      const color = PILL_COLORS[Math.floor(Math.random() * PILL_COLORS.length)];
      // inside bottle initial positions (local to bottle group)
      const x = 0.0 + (Math.random() - 0.5) * 0.6;
      const y = 0.7 + Math.random() * 0.6;
      const z = (Math.random() - 0.5) * 0.6;
      arr.push({ id: i, type, geometry, color, position: new THREE.Vector3(x, y, z), velocity: new THREE.Vector3(0, 0, 0), angular: new THREE.Vector3(Math.random(), Math.random(), Math.random()), released: false, mesh: null, scale: 0.9 + Math.random() * 0.6 });
    }
    return arr;
  }, [count]);

  // refs to meshes
  const meshRefs = useRef([]);
  meshRefs.current = [];
  const addRef = (r) => meshRefs.current.push(r);

  // map scroll progress to release schedule
  useEffect(() => {
    const dispose = scrollYProgress.onChange((p) => {
      // release pills progressively based on progress
      pills.forEach((pl, idx) => {
        const start = 0.15 + (idx / pills.length) * 0.55; // staggered from 15% to ~70%
        if (!pl.released && p >= start) {
          pl.released = true;
          // initial impulse outward relative to bottle opening (world space approximation)
          const forceX = -1.0 + (Math.random() - 0.5) * 1.5;
          const forceY = -1.0 + Math.random() * 0.5;
          const forceZ = (Math.random() - 0.5) * 0.8;
          pl.velocity.set(forceX * (1 + Math.random()), forceY * (1 + Math.random()), forceZ * (1 + Math.random()));
          // small angular velocity
          pl.angular.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
        }
      });
    });
    return () => dispose && dispose();
  }, [pills, scrollYProgress]);

  useFrame((state, delta) => {
    // basic gravity
    const gravity = new THREE.Vector3(0, -9.8 * 0.6 * delta, 0);
    for (let i = 0; i < pills.length; i++) {
      const pl = pills[i];
      if (!pl.mesh) continue;
      if (pl.released) {
        // integrate velocity
        pl.velocity.add(gravity.clone().multiplyScalar(1));
        pl.position.add(pl.velocity.clone().multiplyScalar(delta * 1.2));
        // simple ground collision (y ~ -0.6)
        if (pl.position.y <= -0.6) {
          pl.position.y = -0.6;
          // bounce
          pl.velocity.y = -pl.velocity.y * 0.25;
          // friction
          pl.velocity.x *= 0.85;
          pl.velocity.z *= 0.85;
          // damping of angular
          pl.angular.multiplyScalar(0.85);
        }

        // simple pairwise collision separation (cheap)
        for (let j = i + 1; j < pills.length; j++) {
          const other = pills[j];
          if (!other.released) continue;
          const dist = pl.position.distanceTo(other.position);
          const minDist = 0.28;
          if (dist > 0 && dist < minDist) {
            const overlap = (minDist - dist) * 0.5;
            const dir = pl.position.clone().sub(other.position).normalize();
            pl.position.add(dir.clone().multiplyScalar(overlap));
            other.position.sub(dir.clone().multiplyScalar(overlap));
            // exchange small velocities
            const v = pl.velocity.clone();
            pl.velocity.lerp(other.velocity, 0.2);
            other.velocity.lerp(v, 0.2);
          }
        }

        // apply rotation via mesh.rotation
        const mesh = pl.mesh;
        mesh.rotation.x += pl.angular.x * delta;
        mesh.rotation.y += pl.angular.y * delta;
        mesh.rotation.z += pl.angular.z * delta;
      } else {
        // subtle inside micro motion
        pl.position.y += Math.sin((state.clock.elapsedTime + i) * 0.5) * 0.0008;
      }

      // write to mesh
      const m = pl.mesh;
      if (m) {
        m.position.copy(pl.position);
        m.scale.setScalar(pl.scale);
      }
    }
  });

  return (
    <group ref={group}>
      {pills.map((pl, idx) => (
        <mesh
          key={pl.id}
          ref={(r) => {
            pl.mesh = r;
            addRef(r);
          }}
          position={[pl.position.x, pl.position.y, pl.position.z]}
          scale={pl.scale}
          castShadow
          receiveShadow
        >
          <primitive object={pl.geometry} />
          <meshStandardMaterial color={pl.color} roughness={0.28} metalness={0} />
        </mesh>
      ))}
    </group>
  );
};

export default PillSystem;
