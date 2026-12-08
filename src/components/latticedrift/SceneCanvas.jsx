import { useEffect, useRef } from 'react';
import {
  AmbientLight,
  BufferGeometry,
  Clock,
  Color,
  DirectionalLight,
  DodecahedronGeometry,
  Fog,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Line,
  LineBasicMaterial,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PointLight,
  Scene,
  SRGBColorSpace,
  TorusKnotGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';
import { motionState, wrap } from './motionState';

function seededRandom(seed) {
  let value = seed % 2147483647;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function makeLoop(points, color, opacity) {
  const geometry = new BufferGeometry().setFromPoints(
    points.map(([x, y, z]) => new Vector3(x, y, z))
  );
  const material = new LineBasicMaterial({ color, transparent: true, opacity });
  return new Line(geometry, material);
}

export function SceneCanvas({
  shardCount = 58,
  fogColor = '#0d0f10',
  className = 'w-full h-full pointer-events-none'
}) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      });
    } catch {
      host.dataset.unavailable = 'true';
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.append(renderer.domElement);

    const scene = new Scene();
    scene.fog = new Fog(fogColor, 14, 38);

    const camera = new PerspectiveCamera(46, 1, 0.1, 80);
    camera.position.set(0, 0, 10);

    scene.add(new AmbientLight('#ffffff', 1.05));

    const keyLight = new DirectionalLight('#f3efe4', 2.3);
    keyLight.position.set(5, 7, 9);
    scene.add(keyLight);

    const mintLight = new PointLight('#66f8b7', 38, 16);
    mintLight.position.set(-7, -3, 4);
    scene.add(mintLight);

    const violetLight = new PointLight('#c7b8ff', 22, 14);
    violetLight.position.set(7, 3, 1);
    scene.add(violetLight);

    const field = new Group();
    scene.add(field);

    const random = seededRandom(38147);
    const shards = Array.from({ length: shardCount }, (_, index) => ({
      x: (random() - 0.5) * 18,
      y: (random() - 0.5) * 11,
      z: (random() - 0.5) * 28,
      scale: 0.3 + random() * 0.95,
      phase: random() * Math.PI * 2,
      spin: (random() - 0.5) * 1.6,
      revealAt: index / 72 - 0.18,
    }));

    const shardGeometry = new IcosahedronGeometry(0.52, 0);
    const shardMaterial = new MeshStandardMaterial({
      transparent: true,
      opacity: 0.76,
      roughness: 0.42,
      metalness: 0.12,
      flatShading: true,
      vertexColors: true,
    });
    const shardMesh = new InstancedMesh(shardGeometry, shardMaterial, shards.length);
    shardMesh.frustumCulled = false;
    field.add(shardMesh);

    const palette = ['#66f8b7', '#c7b8ff', '#f3efe4', '#ff785a'];
    const instanceColor = new Color();
    shards.forEach((_, index) => {
      instanceColor.set(palette[index % palette.length]);
      instanceColor.multiplyScalar(index % 4 === 2 ? 0.72 : 1);
      shardMesh.setColorAt(index, instanceColor);
    });
    if (shardMesh.instanceColor) shardMesh.instanceColor.needsUpdate = true;

    const core = new Group();
    core.position.set(2.4, -0.2, -3.4);
    scene.add(core);

    const knotGeometry = new TorusKnotGeometry(1.15, 0.22, 140, 16, 2, 5);
    const knotMaterial = new MeshStandardMaterial({
      color: '#66f8b7',
      roughness: 0.28,
      metalness: 0.32,
      wireframe: true,
    });
    const knot = new Mesh(knotGeometry, knotMaterial);
    core.add(knot);

    const coreGeometry = new DodecahedronGeometry(1, 1);
    const coreMaterial = new MeshStandardMaterial({
      color: '#f3efe4',
      roughness: 0.66,
      metalness: 0.04,
      flatShading: true,
    });
    const coreBody = new Mesh(coreGeometry, coreMaterial);
    coreBody.scale.setScalar(0.82);
    core.add(coreBody);

    const ellipseA = Array.from({ length: 96 }, (_, index) => {
      const angle = (index / 95) * Math.PI * 2;
      return [
        Math.cos(angle) * 3.6,
        Math.sin(angle) * 1.6,
        Math.sin(angle * 2) * 0.45,
      ];
    });
    const ellipseB = ellipseA.map(([x, y, z]) => [x * 0.72, z * 2.1, y * 0.85]);
    const orbitA = makeLoop(ellipseA, '#c7b8ff', 0.45);
    const orbitB = makeLoop(ellipseB, '#ff785a', 0.35);
    core.add(orbitA, orbitB);

    const clock = new Clock();
    const dummy = new Object3D();
    const cameraTarget = new Vector3();

    const resize = () => {
      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 800 ? 1.35 : 1.65));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const render = () => {
      if (document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const progress = motionState.progress;
      const velocity = Math.min(Math.abs(motionState.velocity) * 0.025, 1.8);
      const direction = motionState.direction;
      const pointerX = motionState.reducedMotion ? 0 : motionState.pointerX;
      const pointerY = motionState.reducedMotion ? 0 : motionState.pointerY;

      field.rotation.y = MathUtils.damp(field.rotation.y, pointerX * 0.12 + progress * 0.42, 4, delta);
      field.rotation.x = MathUtils.damp(field.rotation.x, -pointerY * 0.08, 4, delta);
      field.position.x = MathUtils.damp(field.position.x, pointerX * -0.55, 3, delta);
      field.position.y = MathUtils.damp(field.position.y, pointerY * 0.35, 3, delta);

      shards.forEach((shard, index) => {
        const reveal = motionState.reducedMotion
          ? 0.65
          : MathUtils.smoothstep(progress, shard.revealAt, shard.revealAt + 0.2);
        const travel = progress * 34 + elapsed * 0.08 * shard.spin;
        const z = wrap(shard.z + travel + shard.phase, -18, 12);
        const depthScale = MathUtils.mapLinear(z, -18, 12, 0.28, 1.18);
        const pulse = 1 + Math.sin(elapsed * 0.7 + shard.phase) * 0.08;
        const scale = Math.max(0.015, shard.scale * reveal * depthScale * pulse);

        dummy.position.set(
          shard.x + Math.sin(travel * 0.22 + shard.phase) * (0.55 + velocity) + pointerX * (z * -0.035),
          shard.y + Math.cos(travel * 0.18 + shard.phase) * (0.45 + velocity * 0.5) + pointerY * (z * 0.025),
          z,
        );
        dummy.rotation.set(
          shard.phase + travel * 0.08 * direction,
          shard.phase * 0.6 + travel * 0.11,
          shard.spin + progress * Math.PI * 1.5,
        );
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        shardMesh.setMatrixAt(index, dummy.matrix);
      });
      shardMesh.instanceMatrix.needsUpdate = true;

      core.rotation.x = MathUtils.damp(core.rotation.x, pointerY * 0.18 + progress * 1.2, 3, delta);
      core.rotation.y = MathUtils.damp(core.rotation.y, pointerX * 0.24 + progress * 2.4, 3, delta);
      core.position.z = MathUtils.damp(core.position.z, -2.5 + progress * 2, 3, delta);
      knot.rotation.z += delta * (0.12 + velocity * 0.4);
      knot.scale.setScalar(1 + Math.sin(elapsed * 0.65) * 0.035 + velocity * 0.08);

      cameraTarget.set(pointerX * 0.42, pointerY * -0.24, 10 - progress * 1.2);
      camera.position.lerp(cameraTarget, 1 - Math.exp(-delta * 2.8));
      camera.lookAt(0, 0, -4);

      renderer.render(scene, camera);
    };

    resize();
    renderer.setAnimationLoop(render);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      renderer.setAnimationLoop(null);
      renderer.dispose();
      shardGeometry.dispose();
      shardMaterial.dispose();
      knotGeometry.dispose();
      knotMaterial.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      orbitA.geometry.dispose();
      orbitA.material.dispose();
      orbitB.geometry.dispose();
      orbitB.material.dispose();
      renderer.domElement.remove();
    };
  }, [shardCount, fogColor]);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}

export default SceneCanvas;
