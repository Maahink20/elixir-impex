---
name: cherrytree
description: Cinematic scroll-driven gallery architecture featuring real-time WebGL cherry blossom petal fields, custom GLSL point-sprite shaders with depth-of-field, cursor repulsion, wind simulation, scroll velocity typography FX, and seamless scene tinting.
---

# CherryTree Cinematic WebGL & Scroll Animation Skill

This skill documents the architecture, procedural shaders, and motion design patterns from **CherryTree** (`boydcroberts/CherryTree` / `Alt5ConCre/CherryTree` by Boyd Roberts), an eight-scene cinematic web experience built with Three.js, GSAP, and Lenis.

Origin Reference Repository: [boydcroberts/CherryTree](https://github.com/boydcroberts/CherryTree)

---

## 1. Architectural Highlights

1. **Real-time Procedural Petal Simulation:** 
   - 400 floating particles with zero external asset dependencies (generated via dynamic 256x256 HTML5 canvas with realistic notched sakura cleft and radial transparency gradient).
   - Custom GLSL point sprite shaders rotating petal UVs individually on their own flutter axes (`mat2(c, -s, s, c)`).
   - Interactive cursor repulsion with smoothstep falloff without mutating the underlying physics buffer.
   - Depth-of-field shader calculating distance desaturation, depth fade, and rim brightening.
2. **Scroll-Driven Cinematic Narrative:**
   - Eight continuous visual scenes scored with ambient sound, subtle chromatic tints (`sceneTint`), and film-dust overlays.
   - Scroll velocity effects (`scrollVelocityFx`) applying dynamic skew, blur, and scale to typography and imagery based on user scroll speed.
   - Velocity parallax with spring-damped return when scrolling stops.

---

## 2. Procedural Sakura Petal Canvas Texture

Generating an unmistakable cherry petal with its signature apical notch and soft gradient:

```javascript
export function createPetalTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const cx = 128;
  const gradient = ctx.createRadialGradient(cx, 150, 8, cx, 138, 118);
  gradient.addColorStop(0, "rgba(255, 247, 250, 0.98)");
  gradient.addColorStop(0.42, "rgba(255, 184, 210, 0.92)");
  gradient.addColorStop(0.78, "rgba(236, 118, 154, 0.66)");
  gradient.addColorStop(1, "rgba(232, 116, 151, 0)");

  ctx.filter = "blur(2.6px)";
  ctx.fillStyle = gradient;

  // Sakura geometry: tapered base, two wide rounded lobes, and cleft notch
  ctx.beginPath();
  ctx.moveTo(cx, 232);
  ctx.bezierCurveTo(58, 206, 46, 104, 104, 76);
  ctx.quadraticCurveTo(122, 64, cx, 100);
  ctx.quadraticCurveTo(134, 64, 152, 76);
  ctx.bezierCurveTo(210, 104, 198, 206, cx, 232);
  ctx.closePath();
  ctx.fill();

  const texture = new CanvasTexture(canvas);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}
```

---

## 3. Custom GLSL Shader for Depth-of-Field & Cursor Repulsion

### Vertex Shader:
Displaces points visually away from pointer coordinates and passes flutter rotation and camera depth:

```glsl
attribute float aPhase;
attribute float aRotSpeed;
uniform float uTime;
uniform float uSize;
uniform vec2 uMouse;
uniform float uRepelRadius;
varying float vDepth;
varying float vPhase;
varying float vRot;

void main() {
  vec2 diff = position.xy - uMouse;
  float dist = length(diff);
  float repel = (1.0 - smoothstep(uRepelRadius * 0.08, uRepelRadius, dist)) * 0.8;
  vec3 displaced = vec3(position.xy + normalize(diff + vec2(0.0001)) * repel, position.z);

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  vDepth = clamp(-mvPosition.z / 12.0, 0.0, 1.0);
  vPhase = aPhase;
  vRot = uTime * aRotSpeed + aPhase;

  float sizeFactor = uSize * (300.0 / -mvPosition.z);
  sizeFactor *= mix(1.0, 1.3, vDepth);

  gl_PointSize = sizeFactor;
  gl_Position = projectionMatrix * mvPosition;
}
```

### Fragment Shader:
Rotates UV coordinates inside point sprites and calculates chromatic pink shifts with rim lighting:

```glsl
uniform sampler2D uMap;
uniform float uTime;
uniform float uOpacity;
varying float vDepth;
varying float vPhase;
varying float vRot;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float c = cos(vRot);
  float s = sin(vRot);
  uv = mat2(c, -s, s, c) * uv;
  uv += 0.5;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard;

  vec4 texColor = texture2D(uMap, uv);
  if (texColor.a < 0.05) discard;

  float shift = sin(uTime * 0.3 + vPhase * 6.28) * 0.5 + 0.5;
  vec3 colorA = vec3(0.99, 0.86, 0.89);
  vec3 colorB = vec3(0.93, 0.69, 0.78);
  vec3 baseColor = mix(colorA, colorB, shift);

  float depthFade = mix(1.0, 0.35, vDepth);
  float depthDesaturate = mix(0.0, 0.4, vDepth);
  vec3 gray = vec3(dot(baseColor, vec3(0.299, 0.587, 0.114)));
  vec3 finalColor = mix(baseColor, gray, depthDesaturate);

  // Subtle rim brightening
  float rim = smoothstep(0.45, 0.1, length(gl_PointCoord - 0.5));
  finalColor += rim * 0.12 * vec3(1.0, 0.95, 0.98);

  gl_FragColor = vec4(finalColor * texColor.rgb, texColor.a * uOpacity * depthFade);
}
```

---

## 4. Scroll Velocity Typography Distortion

Tie Lenis or window scroll velocity directly to CSS transforms without layout thrashing:

```javascript
let currentVelocity = 0;
let targetVelocity = 0;

lenis.on('scroll', (e) => {
  targetVelocity = e.velocity;
});

function updateVelocityFx() {
  currentVelocity += (targetVelocity - currentVelocity) * 0.1;
  const clamped = Math.max(-25, Math.min(25, currentVelocity));
  
  const skew = clamped * 0.18;
  const scale = 1 + Math.abs(clamped) * 0.003;
  const blur = Math.abs(clamped) * 0.15;

  element.style.transform = `skewY(${skew}deg) scaleY(${scale})`;
  element.style.filter = blur > 0.5 ? `blur(${blur}px)` : 'none';

  targetVelocity *= 0.92;
  requestAnimationFrame(updateVelocityFx);
}
```

---

## 5. Performance Guidelines

- **Mobile Petal Capping:** Automatically halve particle count (`200` vs `400`) and scale radius down when `matchMedia('(max-width: 760px)').matches` or `maxTouchPoints > 1`.
- **Discard Outside Point Coord:** Ensure `discard` is invoked early in fragment shader for rotated UV coordinates outside `[0.0, 1.0]` and transparent alpha pixels (`texColor.a < 0.05`).
- **Anisotropic Filtering:** Set `texture.anisotropy = 4` on the canvas texture for clean silhouette rendering under extreme tilt angles.
