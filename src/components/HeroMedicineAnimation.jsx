import { useEffect, useRef } from 'react';

/**
 * HeroMedicineAnimation
 * 
 * Exact 1:1 visual and kinetic match to the reference medicine spilling video:
 * 1. Proportional, life-sized tight-cropped HD medicines:
 *    - Sage green & warm cream two-piece capsules (240x91)
 *    - Solid sage green two-piece capsules (240x91)
 *    - Translucent golden-amber oil softgels (211x79)
 *    - True 3D extruded beveled tablets (warm tan & off-white)
 * 2. Seamless Bottle Blending:
 *    - Internal olive-amber capsules gently slide & jostle inside the amber glass body
 *      behind the glossy white glass highlights (no visible clip boundaries)
 *    - Emerging pills slide under the curved upper mouth lip arch & neck threads
 *      while spilling over the lower amber rim
 * 3. Cohesive, continuous pouring cascade strictly inside the Hero section
 *    (purely time-based, NO scroll-driven animation)
 * 4. Interactive click burst on the bottle
 */

const PILL_TYPES = [
  { type: 'capsule_bicolor', src: '/pill-capsule-bicolor.png', baseW: 102, baseH: 39, weight: 0.44 },
  { type: 'softgel_amber',   src: '/pill-softgel-amber.png',   baseW: 86,  baseH: 33, weight: 0.24 },
  { type: 'capsule_sage',    src: '/pill-capsule-sage.png',    baseW: 98,  baseH: 37, weight: 0.14 },
  { type: 'tablet_tan',      src: null,                        radius: 21, thickness: 11, weight: 0.10 },
  { type: 'tablet_white',    src: null,                        radius: 20, thickness: 10, weight: 0.08 },
];

const HeroMedicineAnimation = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef({});
  const fallingParticlesRef = useRef([]);
  const internalPillsRef = useRef([]);
  const lastSpawnTimeRef = useRef(0);
  const nextSpawnDelayRef = useRef(260);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── 1. Preload Tight-Cropped Pill Sprites & Bottle Glass Overlay ──
    const spriteUrls = {
      capsule_bicolor: '/pill-capsule-bicolor.png',
      capsule_sage: '/pill-capsule-sage.png',
      softgel_amber: '/pill-softgel-amber.png',
      capsule_bottle: '/pill-capsule-bottle.png',
      glass_overlay: '/bottle-glass-overlay.png',
    };

    Object.entries(spriteUrls).forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        imagesRef.current[key] = img;
      };
    });

    // ── 2. Resize Canvas to Hero Container ──
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // ── 3. Exact Live Bottle Geometry (Tracks bottleBreathe 1:1) ──
    const getBottleGeometry = () => {
      const bottleEl = document.getElementById('hero-medicine-bottle');
      if (bottleEl && container) {
        const bRect = bottleEl.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();

        const localX = bRect.left - cRect.left;
        const localY = bRect.top - cRect.top;
        const bW = bRect.width;
        const bH = bRect.height;

        // Bottle cylinder tilted at -33.8 degrees
        const axisAngle = -33.8 * (Math.PI / 180);
        const dirInX = Math.cos(axisAngle);  // ~  0.831 (into bottle)
        const dirInY = Math.sin(axisAngle);  // ~ -0.556

        const normX = -dirInY; // ~ 0.556 (across cylinder)
        const normY = dirInX;  // ~ 0.831

        // Exact center of mouth opening in 408x289 bottle image: (96, 202)
        const mouthX = localX + bW * 0.235;
        const mouthY = localY + bH * 0.699;

        // Proportional scale relative to 480px reference bottle
        const scaleFactor = Math.max(0.54, bW / 480);

        return {
          mouthX,
          mouthY,
          dirInX,
          dirInY,
          normX,
          normY,
          scaleFactor,
          bW,
          bH,
          localX,
          localY,
        };
      }

      return {
        mouthX: width * 0.72,
        mouthY: 220,
        dirInX: 0.831,
        dirInY: -0.556,
        normX: 0.556,
        normY: 0.831,
        scaleFactor: width < 640 ? 0.58 : 1.0,
        bW: 500,
        bH: 354,
        localX: width * 0.6,
        localY: 0,
      };
    };

    // ── 4. Weighted Pill Type Selector ──
    const pickPillType = () => {
      const rand = Math.random();
      let cum = 0;
      for (const p of PILL_TYPES) {
        cum += p.weight;
        if (rand <= cum) return p;
      }
      return PILL_TYPES[0];
    };

    // ── 5. Initialize Moving Medicines INSIDE the Bottle Body ──
    const initInternalPills = () => {
      const pills = [];
      // 8 olive-amber capsules strictly inside the body interior (axisDist 88..212)
      // behind the glossy glass highlights, gently shifting forward toward the neck
      for (let i = 0; i < 8; i++) {
        pills.push({
          kind: i % 4 === 0 ? 'softgel_amber' : 'capsule_bottle',
          axisDist: 88 + i * 16 + Math.random() * 8,
          lateralOffset: (Math.random() - 0.5) * 66,
          speed: 14 + Math.random() * 10,
          rotation: -0.55 + (Math.random() - 0.5) * 0.9,
          vrot: (Math.random() - 0.5) * 0.22,
          pitch: Math.random() * Math.PI,
          vpitch: (Math.random() - 0.5) * 0.25,
          phase: Math.random() * Math.PI * 2,
          scaleMul: 0.88 + Math.random() * 0.14,
        });
      }
      internalPillsRef.current = pills;
    };

    initInternalPills();

    // ── 6. Airborne Spawner (Emerging Smoothly from Bottle Mouth) ──
    const spawnAirbornePill = (options = {}) => {
      const { burst = false } = options;
      const geom = getBottleGeometry();
      const pt = pickPillType();

      // Start tucked inside the mouth bowl so upper rim naturally overlaps top edge
      const throatDepth = burst ? 6 + Math.random() * 14 : 10 + Math.random() * 20;
      const lateralSpread = (Math.random() - 0.5) * 58;

      const startX =
        geom.mouthX +
        (geom.dirInX * throatDepth + geom.normX * lateralSpread) * geom.scaleFactor;
      const startY =
        geom.mouthY +
        (geom.dirInY * throatDepth + geom.normY * lateralSpread) * geom.scaleFactor;

      // Ejection trajectory: down-left along bottle tilt (~126 deg), fanning smoothly
      const baseAngle = Math.PI * 0.69;
      const angleSpread = burst ? 0.68 : 0.34;
      const angle = baseAngle + (Math.random() - 0.5) * angleSpread;

      const speed = burst
        ? (150 + Math.random() * 150) * geom.scaleFactor
        : (88 + Math.random() * 72) * geom.scaleFactor;

      const depth = 0.92 + Math.random() * 0.18;

      fallingParticlesRef.current.push({
        pt,
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rotation: -0.5 + (Math.random() - 0.5) * 2.0,
        vrot: (Math.random() - 0.5) * 1.25,
        pitch: Math.random() * Math.PI,
        vpitch: (Math.random() - 0.5) * 1.5,
        scale: geom.scaleFactor * depth,
        alpha: 0.96,
        life: 0,
        depth,
      });
    };

    // ── 7. Physics Tick Function (used both for warm-start and rAF loop) ──
    const stepPhysics = (dt, simTimeMs) => {
      const geom = getBottleGeometry();

      // Advance internal bottle pills
      internalPillsRef.current.forEach((pill) => {
        pill.axisDist -= pill.speed * dt;
        pill.rotation += pill.vrot * dt;
        pill.pitch += pill.vpitch * dt;

        if (pill.axisDist <= 82) {
          pill.axisDist = 212 + Math.random() * 14;
          pill.lateralOffset = (Math.random() - 0.5) * 64;
        }
      });

      // Spawn continuous cohesive pouring rhythm
      if (simTimeMs - lastSpawnTimeRef.current >= nextSpawnDelayRef.current) {
        if (fallingParticlesRef.current.length < 24) {
          spawnAirbornePill();
          // Occasionally pair 2 overlapping pills close together like reference video
          if (Math.random() < 0.35) {
            setTimeout(() => {
              if (fallingParticlesRef.current.length < 26) {
                spawnAirbornePill();
              }
            }, 95);
          }
          lastSpawnTimeRef.current = simTimeMs;
          nextSpawnDelayRef.current = 240 + Math.random() * 140;
        }
      }

      // Advance airborne spilling pills
      const gravity = 235; // px / s^2 for graceful editorial cascade
      const activeParticles = [];

      for (let i = 0; i < fallingParticlesRef.current.length; i++) {
        const p = fallingParticlesRef.current[i];
        p.life += dt;

        p.vy += gravity * dt * p.depth;
        p.vx *= 1 - 0.38 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        p.rotation += p.vrot * dt;
        p.pitch += p.vpitch * dt;
        p.vx += Math.sin(p.life * 3.2 + i) * 10 * dt;

        // Smooth fade before exiting bottom edge of Hero
        if (p.y > height - 115) {
          p.alpha -= dt * 2.8;
        }

        if (p.alpha > 0.02 && p.y < height + 50 && p.x > -100 && p.x < width + 100) {
          activeParticles.push(p);
        }
      }

      fallingParticlesRef.current = activeParticles;
      return geom;
    };

    // Warm-start ~1.1s of physics synchronously so the pouring cluster is already mid-spill on mount!
    if (!prefersReducedMotion) {
      let simTime = 0;
      for (let step = 0; step < 36; step++) {
        simTime += 32;
        stepPhysics(0.032, simTime);
      }
      lastSpawnTimeRef.current = performance.now();
    }

    // ── 8. Procedural 3D Extruded Beveled Coin Tablet Renderer ──
    const draw3DTablet = (targetCtx, r, thickness, pitch, palette, alpha) => {
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const ry = Math.max(2.4, r * Math.abs(cosP));
      const extrude = thickness * Math.abs(sinP);
      const offsetDir = cosP >= 0 ? 1 : -1;

      targetCtx.save();
      targetCtx.globalAlpha = alpha;

      // Cylindrical edge thickness when tilted
      if (extrude > 0.8) {
        const sideGrad = targetCtx.createLinearGradient(-r, 0, r, 0);
        sideGrad.addColorStop(0, palette.sideDark);
        sideGrad.addColorStop(0.35, palette.sideLight);
        sideGrad.addColorStop(0.75, palette.sideMid);
        sideGrad.addColorStop(1, palette.sideDark);

        targetCtx.fillStyle = sideGrad;
        targetCtx.beginPath();
        targetCtx.ellipse(0, offsetDir * extrude * 0.5, r, ry, 0, 0, Math.PI * 2);
        targetCtx.fill();

        targetCtx.beginPath();
        targetCtx.rect(-r, -offsetDir * extrude * 0.5, r * 2, offsetDir * extrude);
        targetCtx.fill();
      }

      // Top elliptical coin face
      const faceY = -offsetDir * extrude * 0.5;
      const faceGrad = targetCtx.createRadialGradient(-r * 0.3, faceY - ry * 0.3, r * 0.1, 0, faceY, r * 1.05);
      faceGrad.addColorStop(0, palette.faceLight);
      faceGrad.addColorStop(0.65, palette.faceMid);
      faceGrad.addColorStop(1, palette.faceEdge);

      targetCtx.fillStyle = faceGrad;
      targetCtx.beginPath();
      targetCtx.ellipse(0, faceY, r, ry, 0, 0, Math.PI * 2);
      targetCtx.fill();

      targetCtx.strokeStyle = palette.rim;
      targetCtx.lineWidth = 1.0;
      targetCtx.stroke();

      if (ry > 5) {
        targetCtx.beginPath();
        targetCtx.moveTo(-r * 0.86, faceY);
        targetCtx.lineTo(r * 0.86, faceY);
        targetCtx.strokeStyle = palette.score;
        targetCtx.lineWidth = Math.max(1.0, r * 0.08 * Math.abs(cosP));
        targetCtx.stroke();
      }

      targetCtx.restore();
    };

    const TABLET_PALETTES = {
      tablet_tan: {
        faceLight: '#E8CCA8',
        faceMid: '#D4B288',
        faceEdge: '#B89368',
        sideLight: '#C9A478',
        sideMid: '#AD865A',
        sideDark: '#8B6842',
        rim: 'rgba(255, 240, 220, 0.45)',
        score: 'rgba(115, 82, 48, 0.42)',
      },
      tablet_white: {
        faceLight: '#F8F6F0',
        faceMid: '#E8E4DA',
        faceEdge: '#CFCAC0',
        sideLight: '#DFDBD0',
        sideMid: '#C4BFB4',
        sideDark: '#A5A095',
        rim: 'rgba(255, 255, 255, 0.65)',
        score: 'rgba(130, 126, 118, 0.35)',
      },
    };

    // ── 9. Shared Pill Renderer ──
    const renderPill = (targetCtx, kind, pt, x, y, rotation, pitch, scale, alpha, withShadow = true) => {
      targetCtx.save();
      targetCtx.translate(x, y);
      targetCtx.rotate(rotation);

      if (withShadow) {
        targetCtx.shadowColor = 'rgba(32, 34, 24, 0.16)';
        targetCtx.shadowBlur = 13 * scale;
        targetCtx.shadowOffsetX = 5 * scale;
        targetCtx.shadowOffsetY = 8 * scale;
      }

      if (kind === 'tablet_tan' || kind === 'tablet_white') {
        const r = (pt ? pt.radius : 20) * scale;
        const t = (pt ? pt.thickness : 10) * scale;
        draw3DTablet(targetCtx, r, t, pitch, TABLET_PALETTES[kind], alpha);
      } else {
        const img = imagesRef.current[kind];
        if (img && img.complete && img.naturalWidth > 0) {
          const baseW = pt ? pt.baseW : 96;
          const baseH = pt ? pt.baseH : 37;
          // Volumetric perspective foreshortening along length
          const foreshorten = 0.64 + 0.36 * Math.abs(Math.cos(pitch));
          const drawW = baseW * scale * foreshorten;
          const drawH = baseH * scale;
          targetCtx.globalAlpha = alpha;
          targetCtx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        }
      }

      targetCtx.restore();
    };

    // ── 10. Click / Tap Burst on Bottle ──
    const handleInteraction = (e) => {
      const rect = container.getBoundingClientRect();
      const clickX = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
      const clickY = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;
      const geom = getBottleGeometry();
      const distToMouth = Math.hypot(clickX - geom.mouthX, clickY - geom.mouthY);

      if (distToMouth < 340 || clickX > width * 0.55) {
        for (let i = 0; i < 6; i++) {
          setTimeout(() => spawnAirbornePill({ burst: true }), i * 55);
        }
      }
    };

    const bottleEl = document.getElementById('hero-medicine-bottle');
    if (bottleEl) bottleEl.addEventListener('click', handleInteraction);
    container.addEventListener('click', handleInteraction);

    // ── 11. Animation Loop ──
    let animationFrameId;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      animationFrameId = requestAnimationFrame(loop);
      const dt = Math.min((currentTime - lastTime) / 1000, 0.05);
      lastTime = currentTime;

      if (prefersReducedMotion) return;

      ctx.clearRect(0, 0, width, height);
      const geom = stepPhysics(dt, currentTime);

      // ── A. Render Subtle Shifting Medicines INSIDE Amber Glass Body (NO clip box) ──
      internalPillsRef.current.forEach((pill) => {
        const jostle = Math.sin(currentTime * 0.0038 + pill.phase) * 3.0;
        const px =
          geom.mouthX +
          (geom.dirInX * pill.axisDist + geom.normX * (pill.lateralOffset + jostle)) * geom.scaleFactor;
        const py =
          geom.mouthY +
          (geom.dirInY * pill.axisDist + geom.normY * (pill.lateralOffset + jostle)) * geom.scaleFactor;

        // Smooth bell-curve opacity fade at ends (zero hard edges)
        const distNorm = (pill.axisDist - 82) / (212 - 82); // 0..1
        const bellFade = Math.sin(Math.max(0, Math.min(1, distNorm)) * Math.PI);
        const latFade = Math.max(0, 1 - Math.abs(pill.lateralOffset) / 42);
        const alpha = 0.52 * bellFade * latFade;

        if (alpha > 0.03) {
          renderPill(
            ctx,
            pill.kind,
            { baseW: 92, baseH: 36, radius: 18, thickness: 9 },
            px,
            py,
            pill.rotation,
            pill.pitch,
            geom.scaleFactor * pill.scaleMul,
            alpha,
            false
          );
        }
      });

      // ── B. Render Spilling Medicines Pouring from Mouth ──
      for (let i = 0; i < fallingParticlesRef.current.length; i++) {
        const p = fallingParticlesRef.current[i];
        renderPill(
          ctx,
          p.pt.type,
          p.pt,
          p.x,
          p.y,
          p.rotation,
          p.pitch,
          p.scale,
          Math.max(0, Math.min(1, p.alpha)),
          true
        );
      }

      // ── C. Stamp Curved Upper Mouth Arch, Neck Collar & Specular Reflections ON TOP ──
      const glassOverlay = imagesRef.current.glass_overlay;
      if (glassOverlay && glassOverlay.complete && glassOverlay.naturalWidth > 0) {
        ctx.drawImage(glassOverlay, geom.localX, geom.localY, geom.bW, geom.bH);
      }
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      if (bottleEl) bottleEl.removeEventListener('click', handleInteraction);
      container.removeEventListener('click', handleInteraction);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none z-[22] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
};

export default HeroMedicineAnimation;
