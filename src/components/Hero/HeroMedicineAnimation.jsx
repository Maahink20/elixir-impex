import { useMemo } from 'react';
import { motion, useTransform } from 'framer-motion';

// Pristine clean sprites (unbroken, zero fragments, sharp 3D reflections)
import bottleImgWebp from '/assets/sprites/bottle-only.webp';
import bottleImgPng from '/assets/sprites/bottle-only.png';
import tealCapWebp from '/assets/sprites/pill-teal-capsule.webp';
import coralCapWebp from '/assets/sprites/pill-coral-capsule.webp';
import yellowTabWebp from '/assets/sprites/pill-yellow-tablet.webp';
import whiteTabWebp from '/assets/sprites/pill-white-tablet.webp';
import tealHorizWebp from '/assets/sprites/pill-teal-capsule-horiz.webp';
import coralTiltWebp from '/assets/sprites/pill-coral-capsule-tilt.webp';
import burgCapWebp from '/assets/sprites/pill-burgundy-capsule.webp';

/* ─── Studio Contour Grounding Shadow for Amber Bottle ─────────────
 * Smooth, contour-following drop-shadow that eliminates all rectangular
 * or polygonal artifacts and provides deep, three-dimensional studio lift.
 */
const BOTTLE_SHADOW = [
  'drop-shadow(6px 12px 14px rgba(58, 42, 32, 0.16))',
  'drop-shadow(10px 20px 28px rgba(58, 42, 32, 0.08))',
].join(' ');

/* ─── 33 Independent Waterfall Pills (3 Depth Layers) ─────────────
 * Studio-calibrated density for a flagship, rich pharmaceutical waterfall:
 *   - Background: 10 pills (~22px–40px, soft opacity 0.82, slower drift)
 *   - Midground:  15 pills (~32px–52px, crisp focus, opacity 0.96, warm grounding shadow)
 *   - Foreground: 8 pills (~38px–63px, max width, crisp 3D reflections, gravity drift)
 * Tablet: ~21 pills active; Mobile: 13 pills active.
 */
const WATERFALL_PILLS = [
  // ── BACKGROUND LAYER (10 pills: delicate, softer opacity, slower drift)
  {
    id: 'bg-1',
    layer: 'bg',
    sprite: tealCapWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[24px] sm:w-[30px] md:w-[36px] lg:w-[38px]',
    pathIndex: 1, // left fan
    duration: 8.4,
    delay: -0.3,
    startRot: -30,
    endRot: 65,
    mobile: false,
  },
  {
    id: 'bg-2',
    layer: 'bg',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[26px] sm:w-[32px] md:w-[38px] lg:w-[40px]',
    pathIndex: 3, // center stream
    duration: 8.0,
    delay: -1.1,
    startRot: 15,
    endRot: 110,
    mobile: true,
  },
  {
    id: 'bg-3',
    layer: 'bg',
    sprite: coralCapWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[22px] sm:w-[28px] md:w-[34px] lg:w-[36px]',
    pathIndex: 5, // right fan
    duration: 8.6,
    delay: -1.9,
    startRot: 40,
    endRot: -35,
    mobile: false,
  },
  {
    id: 'bg-4',
    layer: 'bg',
    sprite: whiteTabWebp,
    alt: 'White tablet',
    widthClass: 'w-[24px] sm:w-[30px] md:w-[36px] lg:w-[38px]',
    pathIndex: 2, // left-mid fan
    duration: 8.2,
    delay: -2.7,
    startRot: -15,
    endRot: 75,
    mobile: false,
  },
  {
    id: 'bg-5',
    layer: 'bg',
    sprite: tealHorizWebp,
    alt: 'Horizontal teal capsule',
    widthClass: 'w-[26px] sm:w-[32px] md:w-[38px] lg:w-[40px]',
    pathIndex: 4, // center-right stream
    duration: 8.5,
    delay: -3.5,
    startRot: 20,
    endRot: 120,
    mobile: true,
  },
  {
    id: 'bg-6',
    layer: 'bg',
    sprite: coralTiltWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[24px] sm:w-[30px] md:w-[36px] lg:w-[38px]',
    pathIndex: 6, // far right fan
    duration: 8.1,
    delay: -4.3,
    startRot: 5,
    endRot: -75,
    mobile: false,
  },
  {
    id: 'bg-7',
    layer: 'bg',
    sprite: burgCapWebp,
    alt: 'Burgundy capsule',
    widthClass: 'w-[23px] sm:w-[29px] md:w-[35px] lg:w-[37px]',
    pathIndex: 3, // center stream
    duration: 8.3,
    delay: -5.1,
    startRot: -25,
    endRot: 80,
    mobile: true,
  },
  {
    id: 'bg-8',
    layer: 'bg',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[25px] sm:w-[31px] md:w-[37px] lg:w-[39px]',
    pathIndex: 1, // left fan
    duration: 8.7,
    delay: -5.9,
    startRot: 35,
    endRot: 130,
    mobile: false,
  },
  {
    id: 'bg-9',
    layer: 'bg',
    sprite: tealCapWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[24px] sm:w-[30px] md:w-[36px] lg:w-[38px]',
    pathIndex: 5, // right fan
    duration: 8.2,
    delay: -6.7,
    startRot: -10,
    endRot: 55,
    mobile: true,
  },
  {
    id: 'bg-10',
    layer: 'bg',
    sprite: whiteTabWebp,
    alt: 'White tablet',
    widthClass: 'w-[23px] sm:w-[29px] md:w-[35px] lg:w-[37px]',
    pathIndex: 2, // left-mid fan
    duration: 8.5,
    delay: -7.5,
    startRot: 25,
    endRot: 95,
    mobile: false,
  },

  // ── MIDGROUND LAYER (15 pills: natural scale, medium speed, natural depth)
  {
    id: 'mid-1',
    layer: 'mid',
    sprite: coralTiltWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[32px] sm:w-[38px] md:w-[46px] lg:w-[48px]',
    pathIndex: 1, // left fan
    duration: 6.8,
    delay: -0.2,
    startRot: -25,
    endRot: 90,
    mobile: false,
  },
  {
    id: 'mid-2',
    layer: 'mid',
    sprite: tealCapWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[34px] sm:w-[40px] md:w-[48px] lg:w-[50px]',
    pathIndex: 3, // center stream
    duration: 6.4,
    delay: -0.65,
    startRot: 10,
    endRot: -70,
    mobile: true,
  },
  {
    id: 'mid-3',
    layer: 'mid',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[36px] sm:w-[42px] md:w-[50px] lg:w-[52px]',
    pathIndex: 2, // left-mid fan
    duration: 6.6,
    delay: -1.1,
    startRot: -35,
    endRot: 55,
    mobile: true,
  },
  {
    id: 'mid-4',
    layer: 'mid',
    sprite: burgCapWebp,
    alt: 'Burgundy capsule',
    widthClass: 'w-[32px] sm:w-[38px] md:w-[46px] lg:w-[48px]',
    pathIndex: 4, // center-right stream
    duration: 6.9,
    delay: -1.55,
    startRot: 20,
    endRot: 125,
    mobile: true,
  },
  {
    id: 'mid-5',
    layer: 'mid',
    sprite: tealHorizWebp,
    alt: 'Horizontal teal capsule',
    widthClass: 'w-[36px] sm:w-[42px] md:w-[50px] lg:w-[52px]',
    pathIndex: 5, // right fan
    duration: 6.3,
    delay: -2.0,
    startRot: -10,
    endRot: 40,
    mobile: false,
  },
  {
    id: 'mid-6',
    layer: 'mid',
    sprite: whiteTabWebp,
    alt: 'White tablet',
    widthClass: 'w-[34px] sm:w-[40px] md:w-[48px] lg:w-[50px]',
    pathIndex: 3, // center stream
    duration: 6.7,
    delay: -2.45,
    startRot: 45,
    endRot: -25,
    mobile: true,
  },
  {
    id: 'mid-7',
    layer: 'mid',
    sprite: coralTiltWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[32px] sm:w-[38px] md:w-[46px] lg:w-[48px]',
    pathIndex: 2, // left-mid fan
    duration: 6.5,
    delay: -2.9,
    startRot: -25,
    endRot: 65,
    mobile: false,
  },
  {
    id: 'mid-8',
    layer: 'mid',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[36px] sm:w-[42px] md:w-[50px] lg:w-[52px]',
    pathIndex: 6, // far right fan
    duration: 7.0,
    delay: -3.35,
    startRot: 15,
    endRot: 105,
    mobile: false,
  },
  {
    id: 'mid-9',
    layer: 'mid',
    sprite: tealCapWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[33px] sm:w-[39px] md:w-[47px] lg:w-[49px]',
    pathIndex: 4, // center-right stream
    duration: 6.5,
    delay: -3.8,
    startRot: -18,
    endRot: 80,
    mobile: true,
  },
  {
    id: 'mid-10',
    layer: 'mid',
    sprite: burgCapWebp,
    alt: 'Burgundy capsule',
    widthClass: 'w-[33px] sm:w-[39px] md:w-[47px] lg:w-[49px]',
    pathIndex: 1, // left fan
    duration: 6.8,
    delay: -4.25,
    startRot: 30,
    endRot: -50,
    mobile: false,
  },
  {
    id: 'mid-11',
    layer: 'mid',
    sprite: whiteTabWebp,
    alt: 'White tablet',
    widthClass: 'w-[35px] sm:w-[41px] md:w-[49px] lg:w-[51px]',
    pathIndex: 5, // right fan
    duration: 6.4,
    delay: -4.7,
    startRot: -30,
    endRot: 70,
    mobile: true,
  },
  {
    id: 'mid-12',
    layer: 'mid',
    sprite: coralCapWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[34px] sm:w-[40px] md:w-[48px] lg:w-[50px]',
    pathIndex: 3, // center stream
    duration: 6.6,
    delay: -5.15,
    startRot: 18,
    endRot: 115,
    mobile: false,
  },
  {
    id: 'mid-13',
    layer: 'mid',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[35px] sm:w-[41px] md:w-[49px] lg:w-[51px]',
    pathIndex: 4, // center-right stream
    duration: 6.7,
    delay: -5.6,
    startRot: -12,
    endRot: 45,
    mobile: false,
  },
  {
    id: 'mid-14',
    layer: 'mid',
    sprite: tealHorizWebp,
    alt: 'Horizontal teal capsule',
    widthClass: 'w-[34px] sm:w-[40px] md:w-[48px] lg:w-[50px]',
    pathIndex: 2, // left-mid fan
    duration: 6.5,
    delay: -6.05,
    startRot: 16,
    endRot: -65,
    mobile: false,
  },
  {
    id: 'mid-15',
    layer: 'mid',
    sprite: burgCapWebp,
    alt: 'Burgundy capsule',
    widthClass: 'w-[33px] sm:w-[39px] md:w-[47px] lg:w-[49px]',
    pathIndex: 3, // center stream
    duration: 6.6,
    delay: -6.5,
    startRot: -22,
    endRot: 85,
    mobile: false,
  },

  // ── FOREGROUND LAYER (8 pills: crisp focus, faster drift, physically believable size)
  {
    id: 'fg-1',
    layer: 'fg',
    sprite: tealCapWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[38px] sm:w-[46px] md:w-[56px] lg:w-[58px]',
    pathIndex: 2, // left-mid fan
    duration: 5.4,
    delay: -0.4,
    startRot: -15,
    endRot: 75,
    mobile: true,
  },
  {
    id: 'fg-2',
    layer: 'fg',
    sprite: coralTiltWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[40px] sm:w-[48px] md:w-[58px] lg:w-[60px]',
    pathIndex: 4, // center-right stream
    duration: 5.2,
    delay: -1.1,
    startRot: 20,
    endRot: -60,
    mobile: true,
  },
  {
    id: 'fg-3',
    layer: 'fg',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[42px] sm:w-[50px] md:w-[60px] lg:w-[62px]',
    pathIndex: 3, // center stream
    duration: 5.5,
    delay: -1.8,
    startRot: -20,
    endRot: 85,
    mobile: true,
  },
  {
    id: 'fg-4',
    layer: 'fg',
    sprite: whiteTabWebp,
    alt: 'White tablet',
    widthClass: 'w-[40px] sm:w-[48px] md:w-[58px] lg:w-[60px]',
    pathIndex: 1, // left fan
    duration: 5.3,
    delay: -2.4,
    startRot: 30,
    endRot: 135,
    mobile: false,
  },
  {
    id: 'fg-5',
    layer: 'fg',
    sprite: tealHorizWebp,
    alt: 'Teal capsule',
    widthClass: 'w-[42px] sm:w-[50px] md:w-[60px] lg:w-[62px]',
    pathIndex: 5, // right fan
    duration: 5.6,
    delay: -3.1,
    startRot: -10,
    endRot: 50,
    mobile: false,
  },
  {
    id: 'fg-6',
    layer: 'fg',
    sprite: burgCapWebp,
    alt: 'Burgundy capsule',
    widthClass: 'w-[38px] sm:w-[46px] md:w-[56px] lg:w-[58px]',
    pathIndex: 3, // center stream
    duration: 5.4,
    delay: -3.8,
    startRot: 25,
    endRot: -45,
    mobile: false,
  },
  {
    id: 'fg-7',
    layer: 'fg',
    sprite: coralCapWebp,
    alt: 'Coral capsule',
    widthClass: 'w-[41px] sm:w-[49px] md:w-[59px] lg:w-[61px]',
    pathIndex: 2, // left-mid fan
    duration: 5.2,
    delay: -4.4,
    startRot: -18,
    endRot: 60,
    mobile: false,
  },
  {
    id: 'fg-8',
    layer: 'fg',
    sprite: yellowTabWebp,
    alt: 'Yellow scored tablet',
    widthClass: 'w-[43px] sm:w-[51px] md:w-[61px] lg:w-[63px]',
    pathIndex: 4, // center-right stream
    duration: 5.5,
    delay: -5.1,
    startRot: 15,
    endRot: -80,
    mobile: false,
  },
];

/* ─── 10 Internal Glass Gliding Pills (Continuous Interior Waterfall) ────
 * Depth-staggered: gliding diagonally down the bottle's inner chamber toward the neck.
 * True-to-scale pills (40px–50px) that travel the full diagonal axis of the amber bottle
 * and seamlessly hand off into the exterior waterfall stream at the bottle lip.
 */
const INTERNAL_PILLS = [
  // Center lane (flows down the center diagonal spine)
  { id: 'in-1', sprite: yellowTabWebp, top: '20%', left: '65%', travelX: -104, travelY: 125, delay: -0.2, dur: 4.1, scale: 0.94, opacity: 0.52, rotStart: -25, rotEnd: 20 },
  { id: 'in-2', sprite: tealCapWebp,   top: '21%', left: '64%', travelX: -102, travelY: 123, delay: -1.0, dur: 4.0, scale: 0.96, opacity: 0.54, rotStart: 15, rotEnd: 60 },
  { id: 'in-3', sprite: coralCapWebp,  top: '19%', left: '67%', travelX: -106, travelY: 127, delay: -1.9, dur: 4.3, scale: 0.92, opacity: 0.50, rotStart: -18, rotEnd: 35 },
  { id: 'in-4', sprite: whiteTabWebp,  top: '22%', left: '62%', travelX: -100, travelY: 121, delay: -2.8, dur: 4.2, scale: 0.95, opacity: 0.52, rotStart: 25, rotEnd: 75 },

  // Lower lane (along the lower underside wall)
  { id: 'in-5', sprite: burgCapWebp,   top: '28%', left: '72%', travelX: -114, travelY: 112, delay: -0.6, dur: 3.9, scale: 0.94, opacity: 0.52, rotStart: -20, rotEnd: 30 },
  { id: 'in-6', sprite: yellowTabWebp, top: '26%', left: '70%', travelX: -110, travelY: 114, delay: -1.5, dur: 4.4, scale: 0.96, opacity: 0.50, rotStart: 30, rotEnd: 85 },
  { id: 'in-7', sprite: coralTiltWebp, top: '29%', left: '74%', travelX: -116, travelY: 110, delay: -2.3, dur: 4.1, scale: 0.92, opacity: 0.50, rotStart: -10, rotEnd: 45 },

  // Upper lane (along the upper glass ridge)
  { id: 'in-8', sprite: tealHorizWebp, top: '16%', left: '57%', travelX: -84,  travelY: 128, delay: -0.4, dur: 4.2, scale: 0.94, opacity: 0.50, rotStart: -15, rotEnd: 25 },
  { id: 'in-9', sprite: tealCapWebp,   top: '17%', left: '55%', travelX: -80,  travelY: 127, delay: -1.3, dur: 3.9, scale: 0.96, opacity: 0.54, rotStart: 20, rotEnd: -30 },
  { id: 'in-10', sprite: whiteTabWebp, top: '15%', left: '58%', travelX: -86,  travelY: 129, delay: -2.6, dur: 4.3, scale: 0.93, opacity: 0.52, rotStart: -22, rotEnd: 40 },
];

/* ─── Trajectory Keyframes ────────────────────────────────────────
 * Origin (0,0) is pinned deep inside the open bottle mouth.
 * Smooth acceleration out of the neck, fanning gracefully downward
 * across the lower-center and bottom-right whitespace.
 */
const TRAJECTORY_STYLES = `
@keyframes pillFlowPath1 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.92);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(-28px * var(--flow-scale, 1)), calc(105px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 20deg)) scale(0.96);
  }
  60% {
    transform: translate3d(calc(-105px * var(--flow-scale, 1)), calc(275px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 55deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(-195px * var(--flow-scale, 1)), calc(460px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 12deg)) scale(0.96);
  }
  100% {
    transform: translate3d(calc(-255px * var(--flow-scale, 1)), calc(580px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.88);
    opacity: 0;
  }
}

@keyframes pillFlowPath2 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.92);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(-18px * var(--flow-scale, 1)), calc(112px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 16deg)) scale(0.96);
  }
  60% {
    transform: translate3d(calc(-68px * var(--flow-scale, 1)), calc(290px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 48deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(-135px * var(--flow-scale, 1)), calc(480px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 8deg)) scale(0.97);
  }
  100% {
    transform: translate3d(calc(-175px * var(--flow-scale, 1)), calc(605px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.90);
    opacity: 0;
  }
}

@keyframes pillFlowPath3 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.93);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(-5px * var(--flow-scale, 1)), calc(118px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 12deg)) scale(0.97);
  }
  60% {
    transform: translate3d(calc(-20px * var(--flow-scale, 1)), calc(305px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 36deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(-40px * var(--flow-scale, 1)), calc(495px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 8deg)) scale(0.98);
  }
  100% {
    transform: translate3d(calc(-55px * var(--flow-scale, 1)), calc(625px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.91);
    opacity: 0;
  }
}

@keyframes pillFlowPath4 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.93);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(10px * var(--flow-scale, 1)), calc(120px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 14deg)) scale(0.97);
  }
  60% {
    transform: translate3d(calc(30px * var(--flow-scale, 1)), calc(300px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 40deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(52px * var(--flow-scale, 1)), calc(490px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 8deg)) scale(0.98);
  }
  100% {
    transform: translate3d(calc(68px * var(--flow-scale, 1)), calc(615px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.91);
    opacity: 0;
  }
}

@keyframes pillFlowPath5 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.92);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(22px * var(--flow-scale, 1)), calc(112px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 12deg)) scale(0.96);
  }
  60% {
    transform: translate3d(calc(68px * var(--flow-scale, 1)), calc(290px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 35deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(118px * var(--flow-scale, 1)), calc(470px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 10deg)) scale(0.97);
  }
  100% {
    transform: translate3d(calc(152px * var(--flow-scale, 1)), calc(590px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.90);
    opacity: 0;
  }
}

@keyframes pillFlowPath6 {
  0% {
    transform: translate3d(0px, 0px, 0) rotate(var(--rot-start)) scale(0.91);
    opacity: 0;
  }
  4% {
    opacity: var(--pill-opacity, 1);
  }
  30% {
    transform: translate3d(calc(32px * var(--flow-scale, 1)), calc(105px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 14deg)) scale(0.95);
  }
  60% {
    transform: translate3d(calc(100px * var(--flow-scale, 1)), calc(275px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-start) + 38deg)) scale(1.0);
  }
  85% {
    opacity: var(--pill-opacity, 1);
    transform: translate3d(calc(168px * var(--flow-scale, 1)), calc(450px * var(--flow-scale, 1)), 0) rotate(calc(var(--rot-end) - 12deg)) scale(0.95);
  }
  100% {
    transform: translate3d(calc(210px * var(--flow-scale, 1)), calc(565px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(0.88);
    opacity: 0;
  }
}

/* ── Continuous internal glass pill waterfall glide ──
 * True diagonal travel: glides from upper body to the mouth lip,
 * fading smoothly into the exterior waterfall emergence.
 */
@keyframes interiorWaterfallFlow {
  0% {
    transform: translate3d(0, 0, 0) rotate(var(--rot-start)) scale(var(--pill-scale, 0.94));
    opacity: 0;
  }
  14% {
    opacity: var(--in-opacity, 0.82);
  }
  75% {
    opacity: var(--in-opacity, 0.82);
  }
  92% {
    opacity: calc(var(--in-opacity, 0.82) * 0.35);
  }
  100% {
    transform: translate3d(calc(var(--travel-x) * 1px * var(--flow-scale, 1)), calc(var(--travel-y) * 1px * var(--flow-scale, 1)), 0) rotate(var(--rot-end)) scale(calc(var(--pill-scale, 0.94) * 1.02));
    opacity: 0;
  }
}
    opacity: 0;
  }
}

/* ── Subtle ambient breathing for the bottle ── */
@keyframes bottleGentleBreathe {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-3px) rotate(-1.2deg);
  }
}

/* ── Responsive flow scale variables ── */
.hero-medicine-container {
  --flow-scale: 1.0;
}
@media (max-width: 1024px) {
  .hero-medicine-container {
    --flow-scale: 0.78;
  }
}
@media (max-width: 768px) {
  .hero-medicine-container {
    --flow-scale: 0.55;
  }
}

/* ── Reduced motion override: pause continuous animation ── */
@media (prefers-reduced-motion: reduce) {
  .pill-waterfall-item,
  .internal-pill-item {
    animation-play-state: paused !important;
  }
  .bottle-breathe-item {
    animation: none !important;
  }
}
`;

/**
 * HeroMedicineAnimation
 *
 * Refined Hero visual component:
 * 1. Clean open-mouth bottle: no stuck capsule, full glass reflections.
 * 2. High position directly below 'Enquiry' and 'Cart' navbar items with
 *    a clean 24px-36px vertical gap, zero clipping.
 * 3. 20 high-resolution waterfall pills scaled realistically (34px-62px max desktop),
 *    flowing from inside the open mouth with natural gravity acceleration.
 * 4. Subtle internal bottle motion (amber-tinted pills gliding through glass cavity).
 * 5. Full 60fps GPU performance, zero overlap, prefers-reduced-motion support.
 */
const HeroMedicineAnimation = ({ scrollYProgress, reducedMotion }) => {
  // Scroll transforms for bottle pour
  const bottleScrollRotate = useTransform(scrollYProgress, [0, 0.7], [0, -7]);
  const bottleScrollY = useTransform(scrollYProgress, [0, 0.7], [0, 18]);

  // Depth-separated parallax offsets for pills
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const bgDispersionX = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const midParallaxY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const midDispersionX = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const fgParallaxY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fgDispersionX = useTransform(scrollYProgress, [0, 1], [0, 44]);

  const { bgPills, midPills, fgPills } = useMemo(() => {
    return {
      bgPills: WATERFALL_PILLS.filter((p) => p.layer === 'bg'),
      midPills: WATERFALL_PILLS.filter((p) => p.layer === 'mid'),
      fgPills: WATERFALL_PILLS.filter((p) => p.layer === 'fg'),
    };
  }, []);

  return (
    <div
      className="hero-medicine-container relative w-full h-full flex flex-col items-center md:items-end justify-start pt-10 sm:pt-14 md:pt-36 pr-0 md:pr-4 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Trajectory styles */}
      <style>{TRAJECTORY_STYLES}</style>

      {/* ══════════════════════════════════════════════════════════════
          1. AMBER BOTTLE ANCHOR
          Positioned directly below the Enquiry & Cart navbar items
          Maintains a clean 24px-36px gap below the 80px navbar.
          ══════════════════════════════════════════════════════════════ */}
      <motion.div
        style={reducedMotion ? {} : { rotate: bottleScrollRotate, y: bottleScrollY }}
        className="relative z-20 flex items-center justify-end pr-2 sm:pr-4 md:pr-6"
      >
        <div
          className="bottle-breathe-item relative"
          style={{
            animation: reducedMotion ? 'none' : 'bottleGentleBreathe 6.5s ease-in-out infinite',
            transformOrigin: '78% 22%',
          }}
        >
          {/* ── 0. STUDIO-LIT WIDE AMBIENT FALLOFF DEPTH SHADOW ──
              Soft, unrotated elliptical ambient depth backing placed behind the bottle (z-10).
              Uses a warm-neutral low-opacity radial gradient fading into full transparency at 68%.
              Blended seamlessly onto the #FAF9F9 canvas so the bottle feels physically grounded. */}
          <div
            className="absolute pointer-events-none select-none z-10"
            style={{
              width: '150%',
              height: '150%',
              top: '-25%',
              left: '-25%',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at 55% 45%, rgba(90, 75, 68, 0.12) 0%, rgba(90, 75, 68, 0.05) 45%, transparent 68%)',
              filter: 'blur(28px)',
            }}
          />

          {/* ── 1. CLEAN OPEN-MOUTH AMBER BOTTLE SPRITE ── */}
          <picture>
            <source srcSet={bottleImgWebp} type="image/webp" />
            <img
              src={bottleImgPng}
              alt="Amber pharmaceutical bottle"
              loading="eager"
              draggable={false}
              className={[
                'object-contain select-none pointer-events-none relative z-20',
                // Refined approved scale: clamp(170px, 16vw, 235px) on desktop
                'w-[clamp(120px,34vw,160px)]',
                'sm:w-[clamp(140px,20vw,185px)]',
                'md:w-[clamp(170px,16vw,235px)]',
              ].join(' ')}
              style={{
                filter: BOTTLE_SHADOW,
              }}
            />
          </picture>

          {/* ── 2. STRICTLY MASKED INTERIOR GLASS WATERFALL LAYER ──
              Rendered on top of the bottle (z-25) and clipped strictly to the inner glass cavity polygon.
              Mask shrunk 8%-12% from outer edges so pills never cross glass walls or threads.
              Submerged color grading with amber absorption filter and multiply blend mode. */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden z-25"
            style={{
              clipPath: 'polygon(52% 18%, 78% 22%, 84% 36%, 66% 58%, 42% 72%, 24% 75%, 18% 64%, 26% 46%)',
            }}
          >
            {INTERNAL_PILLS.map((p) => (
              <div
                key={p.id}
                className="internal-pill-item absolute pointer-events-none select-none"
                style={{
                  top: p.top,
                  left: p.left,
                  '--travel-x': p.travelX,
                  '--travel-y': p.travelY,
                  '--in-opacity': p.opacity,
                  '--pill-scale': p.scale,
                  '--rot-start': `${p.rotStart}deg`,
                  '--rot-end': `${p.rotEnd}deg`,
                  animation: `interiorWaterfallFlow ${p.dur}s linear infinite`,
                  animationDelay: `${p.delay}s`,
                  animationPlayState: reducedMotion ? 'paused' : 'running',
                  filter: 'sepia(0.65) saturate(1.5) brightness(0.82) contrast(1.06)',
                  mixBlendMode: 'multiply',
                }}
              >
                <img
                  src={p.sprite}
                  alt=""
                  loading="eager"
                  draggable={false}
                  className="w-[30px] sm:w-[36px] md:w-[44px] lg:w-[46px] h-auto object-contain select-none pointer-events-none"
                />
              </div>
            ))}
          </div>

          {/* ── 3. NON-DESTRUCTIVE STUDIO LIGHTING & GLASS SPECULAR OVERLAY (TOP LAYER) ── */}
          {/* Glass specular highlight rim: catches crisp studio light along upper glass ridge */}
          <div
            className="absolute inset-0 pointer-events-none select-none z-28"
            style={{
              clipPath: 'polygon(22% 52%, 48% 26%, 82% 16%, 86% 22%, 52% 32%, 26% 58%)',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 240, 215, 0.35) 45%, transparent 85%)',
              mixBlendMode: 'overlay',
              filter: 'blur(0.6px)',
            }}
          />
          {/* Studio rim reflection around open neck rim */}
          <div
            className="absolute pointer-events-none select-none z-28"
            style={{
              left: '12%',
              top: '64%',
              width: '24%',
              height: '18%',
              borderRadius: '45%',
              transform: 'rotate(-28deg)',
              border: '1.5px solid rgba(255, 245, 230, 0.35)',
              boxShadow: '0 0 8px rgba(255, 230, 190, 0.25) inset',
              mixBlendMode: 'overlay',
            }}
          />

          {/* ════════════════════════════════════════════════════════════
              4. BOTTLE MOUTH EMITTER ANCHOR
              Pinned directly inside the open bottle neck opening
              (left: 19%, top: 72% of the bottle sprite container).
              All waterfall pills emerge crisply from the mouth.
              ════════════════════════════════════════════════════════════ */}
          <div
            className="absolute z-30 pointer-events-none"
            style={{
              left: '19%',
              top: '72%',
              width: '1px',
              height: '1px',
            }}
          >
            {/* ── BACKGROUND LAYER ── */}
            <motion.div
              style={reducedMotion ? {} : { y: bgParallaxY, x: bgDispersionX }}
              className="absolute inset-0"
            >
              {bgPills.map((pill) => (
                <WaterfallPillInstance key={pill.id} pill={pill} reducedMotion={reducedMotion} />
              ))}
            </motion.div>

            {/* ── MIDGROUND LAYER ── */}
            <motion.div
              style={reducedMotion ? {} : { y: midParallaxY, x: midDispersionX }}
              className="absolute inset-0"
            >
              {midPills.map((pill) => (
                <WaterfallPillInstance key={pill.id} pill={pill} reducedMotion={reducedMotion} />
              ))}
            </motion.div>

            {/* ── FOREGROUND LAYER ── */}
            <motion.div
              style={reducedMotion ? {} : { y: fgParallaxY, x: fgDispersionX }}
              className="absolute inset-0"
            >
              {fgPills.map((pill) => (
                <WaterfallPillInstance key={pill.id} pill={pill} reducedMotion={reducedMotion} />
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ─── Individual Waterfall Pill Component ────────────────────────── */
const WaterfallPillInstance = ({ pill, reducedMotion }) => {
  const {
    layer,
    sprite,
    alt,
    widthClass,
    pathIndex,
    duration,
    delay,
    startRot,
    endRot,
    mobile,
  } = pill;

  // Layer-tuned opacity and soft warm-neutral studio drop shadow
  const layerStyles = useMemo(() => {
    switch (layer) {
      case 'bg':
        return {
          opacity: 0.82,
          filter: 'drop-shadow(3px 8px 12px rgba(58, 42, 32, 0.14))',
          zIndex: 12,
        };
      case 'mid':
        return {
          opacity: 0.96,
          filter: 'drop-shadow(4px 10px 14px rgba(58, 42, 32, 0.17))',
          zIndex: 15,
        };
      case 'fg':
      default:
        return {
          opacity: 1.0,
          filter: 'drop-shadow(5px 12px 16px rgba(58, 42, 32, 0.20))',
          zIndex: 18,
        };
    }
  }, [layer]);

  return (
    <div
      className={[
        'pill-waterfall-item absolute top-0 left-0 pointer-events-none select-none',
        mobile ? 'block' : 'hidden md:block',
      ].join(' ')}
      style={{
        '--pill-opacity': layerStyles.opacity,
        '--rot-start': `${startRot}deg`,
        '--rot-end': `${endRot}deg`,
        animation: `pillFlowPath${pathIndex} ${duration}s cubic-bezier(0.38, 0.05, 0.45, 0.95) infinite`,
        animationDelay: `${delay}s`,
        animationPlayState: reducedMotion ? 'paused' : 'running',
        zIndex: layerStyles.zIndex,
        willChange: 'transform, opacity',
      }}
    >
      <img
        src={sprite}
        alt={alt}
        loading="eager"
        draggable={false}
        className={[
          widthClass,
          'h-auto max-w-none select-none pointer-events-none object-contain',
        ].join(' ')}
        style={{
          filter: layerStyles.filter,
        }}
      />
    </div>
  );
};

export default HeroMedicineAnimation;
