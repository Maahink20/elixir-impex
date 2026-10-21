import React from 'react';
import { DoubleSide } from 'three';

const PharmaceuticalBottle = (props) => {
  // Ultra-realistic Amber Glass/Plastic Material
  const amberMaterial = (
    <meshPhysicalMaterial 
      color="#5e2803" // Rich dark amber
      emissive="#1a0900"
      metalness={0.1}
      roughness={0.05} // Highly glossy
      transmission={0.85} // Deeply transparent
      thickness={1.2} // Refraction thickness
      ior={1.54} // Glass/Hard plastic index of refraction
      clearcoat={1.0} 
      clearcoatRoughness={0.1}
      transparent
      side={DoubleSide}
    />
  );

  return (
    <group {...props} scale={0.85} castShadow receiveShadow>
      {/* Main Body */}
      <mesh castShadow receiveShadow position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.7, 0.7, 2.2, 64]} />
        {amberMaterial}
      </mesh>

      {/* Curved Bottom Edge */}
      <mesh castShadow receiveShadow position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.65, 0.7, 0.2, 64]} />
        {amberMaterial}
      </mesh>
      
      {/* Bottom Base */}
      <mesh position={[0, -1.3, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.05, 64]} />
        {amberMaterial}
      </mesh>

      {/* Shoulder (Tapering to neck) */}
      <mesh castShadow receiveShadow position={[0, 1.15, 0]}>
        <cylinderGeometry args={[0.5, 0.7, 0.3, 64]} />
        {amberMaterial}
      </mesh>

      {/* Neck */}
      <mesh castShadow receiveShadow position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.4, 64]} />
        {amberMaterial}
      </mesh>

      {/* Thread 1 */}
      <mesh castShadow position={[0, 1.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.03, 16, 64]} />
        {amberMaterial}
      </mesh>
      
      {/* Thread 2 */}
      <mesh castShadow position={[0, 1.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.03, 16, 64]} />
        {amberMaterial}
      </mesh>

      {/* Top Lip / Rim */}
      <mesh castShadow position={[0, 1.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.48, 0.07, 16, 64]} />
        <meshPhysicalMaterial 
          color="#381500" // Darker rim
          metalness={0.1}
          roughness={0.1}
          transmission={0.5}
          ior={1.5}
          clearcoat={1.0}
        />
      </mesh>

      {/* Inner Cavity (Dark abyss to simulate interior depth) */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.45, 0.65, 2.3, 32]} />
        <meshStandardMaterial 
          color="#0a0401" 
          roughness={0.8}
          side={DoubleSide}
        />
      </mesh>
      
      {/* Photorealistic Label */}
      <mesh position={[0, -0.1, 0.705]} rotation={[0, -Math.PI / 8, 0]}>
        {/* Slightly pushed out to avoid z-fighting, wrapped perfectly */}
        <cylinderGeometry args={[0.705, 0.705, 1.7, 64, 1, false, -Math.PI / 2.5, Math.PI / 1.25]} />
        <meshPhysicalMaterial 
          color="#426b52" // Deep premium green
          roughness={0.7} // Matte paper feel
          metalness={0.05}
          clearcoat={0.1} // Slight sheen
          side={DoubleSide}
        />
      </mesh>
      
      {/* Label Trim / Design element (White border) */}
      <mesh position={[0, 0.7, 0.706]} rotation={[0, -Math.PI / 8, 0]}>
        <cylinderGeometry args={[0.706, 0.706, 0.05, 64, 1, false, -Math.PI / 2.5, Math.PI / 1.25]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.9, 0.706]} rotation={[0, -Math.PI / 8, 0]}>
        <cylinderGeometry args={[0.706, 0.706, 0.05, 64, 1, false, -Math.PI / 2.5, Math.PI / 1.25]} />
        <meshStandardMaterial color="#ffffff" roughness={0.9} />
      </mesh>
    </group>
  );
};

export default PharmaceuticalBottle;
