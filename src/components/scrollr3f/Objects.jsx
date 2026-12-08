import { useIntersect } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import React, { useMemo, useRef } from "react";
import * as THREE from "three";

function Item({ color, position, children }) {
  const visible = useRef(false);
  const ref = useIntersect((isVisible) => {
    visible.current = isVisible;
  });

  const [xRandomFactor, yRandomFactor] = useMemo(
    () => [(0.5 - Math.random()) * 0.5, (0.5 - Math.random()) * 0.5],
    []
  );

  useFrame(({ clock }, delta) => {
    if (!ref.current) return;
    const elapsedTime = clock.getElapsedTime();
    ref.current.rotation.x = elapsedTime * xRandomFactor;
    ref.current.rotation.y = elapsedTime * yRandomFactor;

    const scale = THREE.MathUtils.damp(
      ref.current.scale.x,
      visible.current ? 1.4 : 0.2,
      5,
      delta
    );
    ref.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={ref} position={position}>
      {children}
      <meshPhysicalMaterial
        transparent
        roughness={0.25}
        metalness={0.1}
        color={color}
      />
    </mesh>
  );
}

const Objects = () => {
  const { height, width } = useThree((state) => state.viewport);

  return (
    <>
      <pointLight color="#3b82f6" position={[8, -25, 5]} intensity={20} />
      <pointLight
        color="#ef4444"
        position={[0, -height * 2.25, 5]}
        intensity={10}
      />
      <Item color="#8b5cf6" position={[0, 1, 0]}>
        <boxGeometry />
      </Item>
      <Item color="#3b82f6" position={[width / 5, -height * 1, 0]}>
        <dodecahedronGeometry />
      </Item>
      <Item color="#a3e635" position={[-width / 3, -height * 1.8, -2]}>
        <coneGeometry args={[1, 1, 6]} />
      </Item>
      <Item color="#c084fc" position={[width / 4, -height * 2, 0]}>
        <coneGeometry args={[1.5, 2, 3]} />
      </Item>
      <Item color="#f97316" position={[-width / 12, -height * 2.5, 0.5]}>
        <coneGeometry args={[0.75, 2.5, 12]} />
      </Item>
      <Item color="#06b6d4" position={[width / 3, -height * 3, -4]}>
        <octahedronGeometry />
      </Item>
    </>
  );
};

export default Objects;
