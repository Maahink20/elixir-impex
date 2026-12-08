import { Point, Points } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import React from "react";

const particleColors = [
  "#673ab7",
  "#f4b677",
  "#1e88e5",
  "#43a047",
  "#e53935",
  "#8e24aa",
];

const Particles = ({ size = 4000 }) => {
  const { width, height } = useThree((state) => state.viewport);

  return (
    <Points limit={size}>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.85} />
      {Array.from({ length: size }).map((_, i) => (
        <Point
          key={i}
          position={[
            (0.5 - Math.random()) * width * 3,
            0.5 * height + Math.random() ** 0.35 * height * -4,
            (0.5 - Math.random()) * 25,
          ]}
          color={particleColors[i % particleColors.length]}
        />
      ))}
    </Points>
  );
};

export default Particles;
