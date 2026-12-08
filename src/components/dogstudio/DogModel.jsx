import React, { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF, useAnimations, useTexture } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

export function DogModel({
  activeMatcapIndex = 2,
  modelPath = "/dogstudio/models/dog.drc.glb",
  position = [0.18, -0.63, 0],
  rotation = [-0.09, Math.PI / 5.5, 0],
  scale = 1,
}) {
  const model = useGLTF(modelPath);
  const { actions } = useAnimations(model.animations, model.scene);

  useThree(({ camera, gl }) => {
    camera.position.z = 0.4;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  useEffect(() => {
    if (actions && actions["Take 001"]) {
      actions["Take 001"].play();
    }
  }, [actions]);

  // Load normal map
  const normalMap = useTexture("/dogstudio/dog_normals.jpg");
  normalMap.flipY = true;
  normalMap.colorSpace = THREE.SRGBColorSpace;

  // Load matcap textures
  const matcaps = useTexture([
    "/dogstudio/matcap/mat-1.png",
    "/dogstudio/matcap/mat-2.png",
    "/dogstudio/matcap/mat-3.png",
    "/dogstudio/matcap/mat-4.png",
    "/dogstudio/matcap/mat-5.png",
    "/dogstudio/matcap/mat-6.png",
    "/dogstudio/matcap/mat-7.png",
    "/dogstudio/matcap/mat-8.png",
    "/dogstudio/matcap/mat-9.png",
    "/dogstudio/matcap/mat-10.png",
    "/dogstudio/matcap/mat-11.png",
    "/dogstudio/matcap/mat-12.png",
    "/dogstudio/matcap/mat-13.png",
    "/dogstudio/matcap/mat-14.png",
    "/dogstudio/matcap/mat-15.png",
    "/dogstudio/matcap/mat-16.png",
    "/dogstudio/matcap/mat-17.png",
    "/dogstudio/matcap/mat-18.png",
    "/dogstudio/matcap/mat-19.png",
    "/dogstudio/matcap/mat-20.png",
  ]);

  matcaps.forEach((tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
  });

  const materialRef = useRef({
    uMatcap1: { value: matcaps[activeMatcapIndex - 1] || matcaps[1] },
    uMatcap2: { value: matcaps[activeMatcapIndex - 1] || matcaps[1] },
    uProgress: { value: 1.0 },
  });

  const dogMaterial = useRef(
    new THREE.MeshMatcapMaterial({
      normalMap,
      matcap: matcaps[activeMatcapIndex - 1] || matcaps[1],
    })
  ).current;

  useEffect(() => {
    dogMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uMatcapTexture1 = materialRef.current.uMatcap1;
      shader.uniforms.uMatcapTexture2 = materialRef.current.uMatcap2;
      shader.uniforms.uProgress = materialRef.current.uProgress;

      shader.fragmentShader = shader.fragmentShader.replace(
        "void main() {",
        `
        uniform sampler2D uMatcapTexture1;
        uniform sampler2D uMatcapTexture2;
        uniform float uProgress;
        void main() {
        `
      );

      shader.fragmentShader = shader.fragmentShader.replace(
        "vec4 matcapColor = texture2D( matcap, uv );",
        `
        vec4 matcapColor1 = texture2D( uMatcapTexture1, uv );
        vec4 matcapColor2 = texture2D( uMatcapTexture2, uv );
        float transitionFactor = 0.2;
        float progress = smoothstep(
          uProgress - transitionFactor,
          uProgress,
          (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5
        );
        vec4 matcapColor = mix(matcapColor2, matcapColor1, progress);
        `
      );
    };
  }, [dogMaterial]);

  // Apply material to mesh
  useEffect(() => {
    model.scene.traverse((child) => {
      if (child.isMesh) {
        child.material = dogMaterial;
      }
    });
  }, [model, dogMaterial]);

  // Trigger smooth matcap transition on activeMatcapIndex change
  const prevIndex = useRef(activeMatcapIndex);
  useEffect(() => {
    if (prevIndex.current !== activeMatcapIndex && matcaps[activeMatcapIndex - 1]) {
      const nextTex = matcaps[activeMatcapIndex - 1];
      materialRef.current.uMatcap1.value = nextTex;

      gsap.to(materialRef.current.uProgress, {
        value: 0.0,
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => {
          materialRef.current.uMatcap2.value = nextTex;
          materialRef.current.uProgress.value = 1.0;
          prevIndex.current = activeMatcapIndex;
        },
      });
    }
  }, [activeMatcapIndex, matcaps]);

  return (
    <>
      <primitive
        object={model.scene}
        position={position}
        rotation={rotation}
        scale={scale}
      />
      <directionalLight color={0xffffff} intensity={8} position={[0, 0, 5]} />
    </>
  );
}

export default DogModel;
