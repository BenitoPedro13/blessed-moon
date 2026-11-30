/**
 * The sky moon's phase (TASK-moon-bake-off.md): the lit fraction it is
 * heading for, 0 new … 1 full, lit limb on the right (waxing). Set by the
 * homepage stage at a chapter boundary, never per frame; read by SkyCanvas,
 * which plays each change as escapement ticks.
 *
 * Plain module state, not React state: the reader is a frame-loop subscriber,
 * and the writer must not re-render anything.
 */

/** Off the homepage the moon is full: the blessed moon. */
export const MOON_DEFAULT = 1;
/** The Overture: a thin crescent, before the stage's first station. */
export const MOON_HERO = 0.08;

let target = MOON_DEFAULT;
let version = 0;

export function setMoonLit(lit: number) {
  const next = Math.min(1, Math.max(0, lit));
  if (next === target) return;
  target = next;
  version++;
}

/** `version` changes with every new target, so a reader can tell a new
 * change from the one it is already playing. */
export function moonTarget() {
  return { lit: target, version };
}
