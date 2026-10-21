import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import PharmaceuticalBottle from './PharmaceuticalBottle';
import Pill from './Pill';
import { CuboidCollider, RigidBody } from '@react-three/rapier';

const PILL_TYPES = [
  { shape: 'two-tone', color: '#3A9DD5', secondaryColor: '#F5F5F0' }, // blue + white
  { shape: 'two-tone', color: '#4F9D74', secondaryColor: '#F5F5F0' }, // green + white
  { shape: 'two-tone', color: '#F0A43A', secondaryColor: '#F5F5F0' }, // orange + white
  { shape: 'two-tone', color: '#F7C948', secondaryColor: '#F5F5F0' }, // yellow + white
  { shape: 'two-tone', color: '#E85D75', secondaryColor: '#F5F5F0' }, // pink + white
  { shape: 'solid', color: '#D94B45' }, // red solid
  { shape: 'round', color: '#F5F5F0' }, // white round tablet
  { shape: 'oval', color: '#F0A43A' }, // orange oval tablet
];

const BottleAndPills = ({ scrollYProgress, reducedMotion }) => {
  const bottleRef = useRef();
  const [releasedPills, setReleasedPills] = useState([]);
  
  // Pre-generate pill data to avoid re-creating on render
  const pillsData = useMemo(() => {
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 30 : 60;
    return Array.from({ length: count }).map((_, i) => {
      const type = PILL_TYPES[Math.floor(Math.random() * PILL_TYPES.length)];
      return {
        id: i,
        color: type.color,
        secondaryColor: type.secondaryColor,
        isCapsule: type.shape,
        // Match user requested timeline: First exits around 20%, main spill at 35%
        releaseThreshold: 0.20 + Math.pow(Math.random(), 2) * 0.4 
      };
    });
  }, []);

  useFrame(() => {
    if (!bottleRef.current) return;
    
    // Read scroll value (0 to 1)
    const p = scrollYProgress?.get?.() ?? 0;
    
    // Animate bottle based on requested scroll choreography:
    // Reference Image: Top-Right quadrant, pointing towards Bottom-Left.
    
    let targetX = 3.0; // off-screen Top-Right
    let targetY = 2.5;
    let targetTilt = 1.4; // Pointing mostly left

    if (p <= 0.15) {
      // 0 to 15% - sliding in from Top-Right
      const progress = p / 0.15;
      targetX = MathUtils.lerp(3.0, 1.2, progress);
      targetY = MathUtils.lerp(2.5, 1.0, progress);
    } else {
      // 15% to 100% - slowly drifting down/left as user scrolls
      targetX = MathUtils.lerp(1.2, 0.8, (p - 0.15) / 0.85);
      targetY = MathUtils.lerp(1.0, 0.5, (p - 0.15) / 0.85);
    }

    if (p >= 0.15) {
      // tilt starts at 15%, spins towards (-,-) Bottom-Left
      // 2.2 radians points left-and-down (like the reference image)
      const tiltProgress = Math.min(1, (p - 0.15) / 0.35);
      targetTilt = MathUtils.lerp(1.4, 2.2, tiltProgress);
    }

    // Move smoothly to the target values
    bottleRef.current.position.set(targetX, targetY, 0);
    // Keep z-rotation matching the tilt
    bottleRef.current.rotation.set(0, 0, targetTilt);

    // Release pills based on scroll progress
    if (!reducedMotion) {
      setReleasedPills(prev => {
        const newlyReleased = pillsData.filter(
          pill => p >= pill.releaseThreshold && !prev.includes(pill.id)
        ).map(p => p.id);
        
        if (newlyReleased.length > 0) {
          return [...prev, ...newlyReleased];
        }
        return prev;
      });
    }
  });

  return (
    <group>
      {/* Bottle visual */}
      <group ref={bottleRef}>
        <PharmaceuticalBottle />
        
        {/* Unreleased pills visible inside the bottle */}
        {pillsData.map(pill => {
          if (releasedPills.includes(pill.id)) return null;
          // Distribute randomly inside the bottle
          const px = (Math.random() - 0.5) * 0.8;
          const py = 0.2 + Math.random() * 1.2;
          const pz = (Math.random() - 0.5) * 0.8;
          const rx = Math.random() * Math.PI;
          const ry = Math.random() * Math.PI;
          
          return (
            <group key={`inside-${pill.id}`} position={[px, py, pz]} rotation={[rx, ry, 0]} scale={0.8}>
              <Pill.Visual color={pill.color} isCapsule={pill.isCapsule} secondaryColor={pill.secondaryColor} />
            </group>
          );
        })}
      </group>

      {/* Physics Floor */}
      <RigidBody type="fixed" position={[0, -2.5, 0]} restitution={0.3} friction={0.7}>
        <CuboidCollider args={[20, 0.5, 20]} />
      </RigidBody>
      
      {/* Walls to keep pills from falling off edge completely immediately */}
      <RigidBody type="fixed" position={[0, 0, -3]} restitution={0.3}>
        <CuboidCollider args={[10, 5, 0.5]} />
      </RigidBody>
      <RigidBody type="fixed" position={[6, 0, 0]} restitution={0.3}>
        <CuboidCollider args={[0.5, 5, 10]} />
      </RigidBody>
      <RigidBody type="fixed" position={[-6, 0, 0]} restitution={0.3}>
        <CuboidCollider args={[0.5, 5, 10]} />
      </RigidBody>

      {/* Released pills with physics */}
      {releasedPills.map(id => {
        const pill = pillsData[id];
        return (
          <Pill 
            key={`physics-${pill.id}`} 
            color={pill.color} 
            secondaryColor={pill.secondaryColor}
            isCapsule={pill.isCapsule} 
            bottleRef={bottleRef}
          />
        );
      })}
    </group>
  );
};

export default BottleAndPills;
