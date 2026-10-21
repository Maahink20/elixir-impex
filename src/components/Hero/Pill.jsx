import React, { useRef, useEffect } from 'react';
import { RigidBody, CapsuleCollider, BallCollider } from '@react-three/rapier';

// Photorealistic Pill Material
const createPillMaterial = (color) => (
  <meshPhysicalMaterial 
    color={color} 
    roughness={0.15} 
    metalness={0.05} 
    clearcoat={1.0} 
    clearcoatRoughness={0.1}
  />
);

export const PillVisual = ({ color, isCapsule, secondaryColor = '#ffffff' }) => {
  return (
    <group scale={0.85}>
      {isCapsule === 'two-tone' ? (
        <group>
          {/* Two-tone capsule */}
          <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.24, 24]} />
            {createPillMaterial(color)}
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.16, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {createPillMaterial(color)}
          </mesh>

          <mesh castShadow receiveShadow position={[0, -0.12, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.24, 24]} />
            {createPillMaterial(secondaryColor)}
          </mesh>
          <mesh castShadow receiveShadow position={[0, -0.24, 0]} rotation={[Math.PI, 0, 0]}>
            <sphereGeometry args={[0.16, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {createPillMaterial(secondaryColor)}
          </mesh>
        </group>
      ) : isCapsule === 'solid' ? (
        <group>
          {/* Solid capsule */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.48, 24]} />
            {createPillMaterial(color)}
          </mesh>
          <mesh castShadow receiveShadow position={[0, 0.24, 0]}>
            <sphereGeometry args={[0.16, 24, 24]} />
            {createPillMaterial(color)}
          </mesh>
          <mesh castShadow receiveShadow position={[0, -0.24, 0]}>
            <sphereGeometry args={[0.16, 24, 24]} />
            {createPillMaterial(color)}
          </mesh>
        </group>
      ) : isCapsule === 'oval' ? (
        <mesh castShadow receiveShadow scale={[1, 0.5, 0.7]}>
          <sphereGeometry args={[0.22, 24, 24]} />
          {createPillMaterial(color)}
        </mesh>
      ) : (
        /* Round tablet */
        <mesh castShadow receiveShadow scale={[1, 0.4, 1]}>
          <cylinderGeometry args={[0.2, 0.2, 0.3, 24]} />
          {createPillMaterial(color)}
        </mesh>
      )}
    </group>
  );
};

const Pill = ({ color, isCapsule, secondaryColor, bottleRef }) => {
  const rigidBodyRef = useRef();

  useEffect(() => {
    if (rigidBodyRef.current && bottleRef?.current) {
      const bottlePos = bottleRef.current.position.clone();
      
      // Spawn deeply inside the newly scaled neck
      const offset = {
        x: (Math.random() - 0.5) * 0.15,
        y: 0.4 + (Math.random() * 0.2), 
        z: (Math.random() - 0.5) * 0.15
      };
      
      // Impulses adjusted for top-left to bottom-left spilling
      const fx = -1.5 + (Math.random() - 0.5) * 2; // strongly left
      const fy = -1.5 - Math.random() * 2;         // strongly down
      const fz = (Math.random() - 0.5) * 2;
      
      const tx = (Math.random() - 0.5) * 0.4;
      const ty = (Math.random() - 0.5) * 0.4;
      const tz = (Math.random() - 0.5) * 0.4;

      rigidBodyRef.current.setTranslation({
        x: bottlePos.x + offset.x,
        y: bottlePos.y + offset.y,
        z: bottlePos.z + offset.z
      }, true);
      
      rigidBodyRef.current.applyImpulse({ x: fx, y: fy, z: fz }, true);
      rigidBodyRef.current.applyTorqueImpulse({ x: tx, y: ty, z: tz }, true);
    }
  }, [bottleRef]);

  return (
    <RigidBody 
      ref={rigidBodyRef} 
      type="dynamic" 
      restitution={0.5} 
      friction={0.5} 
      colliders={false}
    >
      {/* 0.85 scale multiplied onto original collider args */}
      {(isCapsule === 'two-tone' || isCapsule === 'solid') ? (
        <CapsuleCollider args={[0.204, 0.136]} />
      ) : isCapsule === 'oval' ? (
        <BallCollider args={[0.187]} />
      ) : (
        <CapsuleCollider args={[0.0425, 0.17]} rotation={[Math.PI / 2, 0, 0]} />
      )}
      <PillVisual color={color} isCapsule={isCapsule} secondaryColor={secondaryColor} />
    </RigidBody>
  );
};

Pill.Visual = PillVisual;

export default Pill;
