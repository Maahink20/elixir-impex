import { useEffect, useRef } from "react";
import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Clock,
  DirectionalLight,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from "three";

const WORLD_WIDTH = 6.8;
const WORLD_HEIGHT = 8.0;

function createPetalTexture() {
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
  texture.flipY = false;
  texture.needsUpdate = true;
  return texture;
}

const VERTEX_SHADER = `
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
`;

const FRAGMENT_SHADER = `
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
    vec3 colorA = vec3(0.99, 0.88, 0.91);
    vec3 colorB = vec3(0.94, 0.72, 0.82);
    vec3 baseColor = mix(colorA, colorB, shift);

    float depthFade = mix(1.0, 0.35, vDepth);
    float depthDesaturate = mix(0.0, 0.4, vDepth);
    vec3 gray = vec3(dot(baseColor, vec3(0.299, 0.587, 0.114)));
    vec3 finalColor = mix(baseColor, gray, depthDesaturate);

    float rim = smoothstep(0.45, 0.1, length(gl_PointCoord - 0.5));
    finalColor += rim * 0.12 * vec3(1.0, 0.95, 0.98);

    gl_FragColor = vec4(finalColor * texColor.rgb, texColor.a * uOpacity * depthFade);
  }
`;

export function CherryPetalsCanvas({
  count = 350,
  opacity = 0.95,
  className = "w-full h-full pointer-events-none",
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.append(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 0, 8.5);

    scene.add(new AmbientLight(0xffffff, 1.2));
    const dirLight = new DirectionalLight(0xfff5f8, 1.8);
    dirLight.position.set(4, 6, 5);
    scene.add(dirLight);

    const isMobile =
      window.matchMedia("(max-width: 768px)").matches ||
      navigator.maxTouchPoints > 1;
    const finalCount = isMobile ? Math.floor(count * 0.5) : count;
    const petalSize = isMobile ? 0.18 : 0.23;

    const geometry = new BufferGeometry();
    const positions = new Float32Array(finalCount * 3);
    const phases = new Float32Array(finalCount);
    const speeds = new Float32Array(finalCount);
    const rotSpeeds = new Float32Array(finalCount);

    for (let i = 0; i < finalCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * WORLD_WIDTH;
      positions[i3 + 1] = (Math.random() - 0.5) * WORLD_HEIGHT;
      positions[i3 + 2] = -2.8 + Math.random() * 4.6;
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.18 + Math.random() * 0.32;
      rotSpeeds[i] = (Math.random() - 0.5) * 2.2;
    }

    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("aPhase", new BufferAttribute(phases, 1));
    geometry.setAttribute("aRotSpeed", new BufferAttribute(rotSpeeds, 1));

    const texture = createPetalTexture();
    const material = new ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uMap: { value: texture },
        uTime: { value: 0 },
        uSize: { value: petalSize },
        uOpacity: { value: opacity },
        uMouse: { value: new Vector2(999, 999) },
        uRepelRadius: { value: 1.1 },
      },
      transparent: true,
      depthWrite: false,
    });

    const petalMesh = new Points(geometry, material);
    scene.add(petalMesh);

    const clock = new Clock();
    const targetMouse = new Vector2(999, 999);
    const smoothMouse = new Vector2(999, 999);

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(nx * (WORLD_WIDTH / 2), ny * (WORLD_HEIGHT / 2));
    };

    const onPointerLeave = () => {
      targetMouse.set(999, 999);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const render = () => {
      if (document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      smoothMouse.lerp(targetMouse, 0.08);
      material.uniforms.uMouse.value.copy(smoothMouse);
      material.uniforms.uTime.value = elapsed;

      // Update petal falling physics
      const posAttr = geometry.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < finalCount; i++) {
        const i3 = i * 3;
        const phase = phases[i];
        const spd = speeds[i];

        // Falling down + horizontal flutter wave
        arr[i3 + 1] -= spd * delta * 1.8;
        arr[i3] += Math.sin(elapsed * 1.2 + phase) * delta * 0.45;

        // Wrap around boundaries
        if (arr[i3 + 1] < -WORLD_HEIGHT / 2) {
          arr[i3 + 1] = WORLD_HEIGHT / 2 + Math.random() * 0.5;
          arr[i3] = (Math.random() - 0.5) * WORLD_WIDTH;
        }
        if (arr[i3] < -WORLD_WIDTH / 2) arr[i3] = WORLD_WIDTH / 2;
        if (arr[i3] > WORLD_WIDTH / 2) arr[i3] = -WORLD_WIDTH / 2;
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    resize();
    renderer.setAnimationLoop(render);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (texture) texture.dispose();
      renderer.domElement.remove();
    };
  }, [count, opacity]);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}

export default CherryPetalsCanvas;
