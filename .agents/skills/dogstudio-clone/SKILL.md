---
name: dogstudio-clone
description: Interactive 3D WebGL website architecture inspired by DogStudio, featuring Draco GLTF skeletal animations, custom shader onBeforeCompile matcap transitions with diagonal wipe gradients, and GSAP ScrollTrigger model transformations.
---

# DogStudio 3D WebGL & Interactive Matcap Skill

This skill documents the architecture, shaders, and animation patterns from **DogStudio Clone** (`Vaibhav9T/DogStudio_Clone`), which replicates the interactive 3D dog model and interactive matcap transitions pioneered by DogStudio.

Origin Reference Repository: [Vaibhav9T/DogStudio_Clone](https://github.com/Vaibhav9T/DogStudio_Clone)

---

## 1. Core Architectural Pillars

1. **Draco-Compressed Skeletal Model:**
   - Real-time GLB playback using `@react-three/drei`'s `useGLTF` and `useAnimations`.
   - Tone mapping configured with `Three.ReinhardToneMapping` and `SRGBColorSpace`.
2. **Dynamic Matcap Shader Injection (`onBeforeCompile`):**
   - Injects custom GLSL uniforms into Three.js's native `MeshMatcapMaterial`.
   - Diagonal surface transition using view-space coordinates: `(vViewPosition.x + vViewPosition.y) * 0.5 + 0.5`.
   - GSAP animates `uProgress` from 1.0 to 0.0 to execute smooth diagonal color/lighting wipes between matcap textures on hover.
3. **ScrollTrigger Section Choreography:**
   - Continuous camera and model position/rotation offsets bound to section scroll points.

---

## 2. Dynamic Matcap Shader Injection (`onBeforeCompile`)

Injecting two matcap samplers and a progress uniform into `MeshMatcapMaterial`:

```javascript
import * as THREE from 'three';

export function createInteractiveMatcapMaterial({ normalMap, matcap1, matcap2 }) {
  const uniforms = {
    uMatcapTexture1: { value: matcap1 },
    uMatcapTexture2: { value: matcap2 },
    uProgress: { value: 1.0 },
  };

  const material = new THREE.MeshMatcapMaterial({
    normalMap,
    matcap: matcap1,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uMatcapTexture1 = uniforms.uMatcapTexture1;
    shader.uniforms.uMatcapTexture2 = uniforms.uMatcapTexture2;
    shader.uniforms.uProgress = uniforms.uProgress;

    shader.fragmentShader = shader.fragmentShader.replace(
      "void main() {",
      `
      uniform sampler2D uMatcapTexture1;
      uniform sampler2D uMatcapTexture2;
      uniform float uProgress;
      void main() {
      `
    );

    // Replace default matcap sampling with diagonal smoothstep mix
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

  return { material, uniforms };
}
```

---

## 3. Triggering Transitions on UI Hover via GSAP

Seamlessly transitions `matcap1` into `matcap2` and resets progress:

```javascript
import gsap from 'gsap';

export function transitionMatcap(uniforms, nextTexture, duration = 0.8) {
  uniforms.uMatcapTexture1.value = nextTexture;

  gsap.to(uniforms.uProgress, {
    value: 0.0,
    duration,
    ease: "power2.out",
    onComplete: () => {
      // Swap base matcap to the new texture and reset progress back to 1.0
      uniforms.uMatcapTexture2.value = uniforms.uMatcapTexture1.value;
      uniforms.uProgress.value = 1.0;
    },
  });
}
```

---

## 4. Scroll-Driven 3D Model Transformations

Using GSAP ScrollTrigger to move and rotate the 3D model through narrative sections:

```javascript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function bindModelToScroll(modelRef) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#sec-2",
      start: "top bottom",
      end: "top top",
      scrub: 1.2,
    },
  });

  tl.to(modelRef.position, {
    x: 0.5,
    y: -0.4,
    z: 0.2,
    ease: "power1.inOut",
  });

  tl.to(modelRef.rotation, {
    y: Math.PI / 3,
    x: -0.15,
    ease: "power1.inOut",
  }, "<");
}
```

---

## 5. Performance Considerations

- **Draco Compression:** Ensure Draco decoder files (`draco_decoder.wasm`, `draco_wasm_wrapper.js`) are served properly from `/public` or unpkg CDN.
- **Reinhard Tone Mapping:** Set `gl.toneMapping = THREE.ReinhardToneMapping` to prevent high-intensity specular blowout on metallic matcaps.
- **Single Canvas Layer:** Keep the 3D Canvas fixed at `z-index: 0` or `z-index: 1` with `pointer-events-none` so HTML layers (`z-index: 10+`) retain full scroll and click responsiveness.
