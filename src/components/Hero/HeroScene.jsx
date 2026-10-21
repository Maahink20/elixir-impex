import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Environment, SoftShadows, ContactShadows } from '@react-three/drei';
import BottleAndPills from './BottleAndPills';

const HeroScene = ({ scrollYProgress, reducedMotion }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full h-full min-h-[600px] md:min-h-[800px] pointer-events-none">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 42 }}>
        <SoftShadows size={10} samples={16} focus={0.5} />
        
        {/* Premium Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight
          castShadow
          position={[5, 10, 5]}
          intensity={1.5}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
        />
        <pointLight position={[-6, 6, -6]} intensity={0.5} color="#ffffff" />
        <pointLight position={[2, -2, 2]} intensity={0.3} color="#ffa500" />

        <Suspense fallback={
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="red" wireframe />
          </mesh>
        }>
          <Environment preset="studio" />
          <Physics gravity={[0, -9.81, 0]}>
            <BottleAndPills scrollYProgress={scrollYProgress} reducedMotion={reducedMotion} />
            
            {/* Ground for shadows and collision */}
            <mesh 
              receiveShadow 
              position={[0, -1.8, 0]} 
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <planeGeometry args={[50, 50]} />
              <shadowMaterial opacity={0.3} />
            </mesh>
            
          </Physics>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
