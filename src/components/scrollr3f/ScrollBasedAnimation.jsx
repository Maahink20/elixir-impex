import React, { useState } from "react";
import { Scroll, ScrollControls, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Particles from "./Particles";
import Objects from "./Objects";
import HtmlOverlay from "./HtmlOverlay";
import Overlay from "./Overlay";
import ScrollManager from "./ScrollManager";

const ScrollBasedAnimation = ({ pages = 4 }) => {
  const [section, setSection] = useState(0);

  useFrame(({ mouse, camera }) => {
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      mouse.x * 0.5,
      0.03
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      mouse.y * 0.8,
      0.01
    );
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

  return (
    <ScrollControls pages={pages} damping={0.1} horizontal={false}>
      <ScrollManager section={section} onSectionChange={setSection} />
      <Scroll>
        <Sparkles
          count={2000}
          size={8}
          speed={0.02}
          opacity={0.8}
          scale={50}
          color="#fff3b0"
        />
        <Particles size={3000} />
        <Objects />
      </Scroll>
      <Scroll html>
        <HtmlOverlay />
      </Scroll>
      <Scroll>
        <Overlay />
      </Scroll>
    </ScrollControls>
  );
};

export default ScrollBasedAnimation;
