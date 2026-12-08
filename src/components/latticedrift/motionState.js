export const motionState = {
  scroll: 0,
  progress: 0,
  velocity: 0,
  direction: 1,
  pointerX: 0,
  pointerY: 0,
  pointerClientX: 0,
  pointerClientY: 0,
  pointerActive: false,
  reducedMotion: false,
};

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function wrap(value, min, max) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}
