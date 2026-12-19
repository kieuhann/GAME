import type { InputFrame } from '../game/types'

/**
 * Ephemeral touch-joystick state written by mobile HUD controls and sampled
 * inside `Player`'s `useFrame`. Kept outside React state so analog movement
 * never triggers per-frame renders and obeys engine/UI layer boundaries.
 */
const touchState: InputFrame = { moveX: 0, moveZ: 0, run: false }

function clampAxis(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(-1, Math.min(1, value))
}

export function setTouchMove(moveX: number, moveZ: number, run = false): void {
  touchState.moveX = clampAxis(moveX)
  touchState.moveZ = clampAxis(moveZ)
  touchState.run = Boolean(run)
}

export function clearTouchMove(): void {
  touchState.moveX = 0
  touchState.moveZ = 0
  touchState.run = false
}

export function readTouchInput(): Readonly<InputFrame> {
  return touchState
}

/** Combine keyboard and touch axes cleanly into a single clamped InputFrame. */
export function mergeInputFrames(keyboard: InputFrame, touch: Readonly<InputFrame>): InputFrame {
  const moveX = clampAxis(keyboard.moveX + touch.moveX)
  const moveZ = clampAxis(keyboard.moveZ + touch.moveZ)
  return {
    moveX,
    moveZ,
    run: keyboard.run || touch.run,
  }
}
