/**
 * Automatic mobile landscape orientation controller:
 * 1. On touch phones (Android Chrome/Edge/etc.), requests fullscreen + native
 *    `screen.orientation.lock('landscape')` on the first play gesture.
 * 2. On browsers that do not allow orientation locking while held vertically
 *    (e.g. iOS Safari), enables a seamless 90° CW CSS landscape mode
 *    (`data-auto-landscape="true"`) and remaps touch deltas so joystick,
 *    camera drag, and studio drawing align naturally with the rotated screen.
 */

interface LockableOrientation {
  lock?: (orientation: string) => Promise<void>
}

export function isTouchPhone(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(hover: none) and (pointer: coarse)').matches
}

export function isPortraitViewport(): boolean {
  if (typeof window === 'undefined') return false
  return window.innerHeight > window.innerWidth
}

/** Syncs the `data-auto-landscape` attribute on `<html>` based on device & viewport. */
export function syncAutoLandscape(): boolean {
  if (typeof document === 'undefined') return false
  const shouldRotate = isTouchPhone() && isPortraitViewport()
  if (shouldRotate) {
    document.documentElement.dataset.autoLandscape = 'true'
  } else {
    delete document.documentElement.dataset.autoLandscape
  }
  return shouldRotate
}

export function isCssLandscapeRotated(): boolean {
  if (typeof document === 'undefined') return false
  return document.documentElement.dataset.autoLandscape === 'true'
}

/**
 * Convert physical viewport pointer deltas `(dx, dy)` into visual deltas when
 * the app shell is CSS-rotated 90° clockwise (visual +X = physical +Y, visual +Y = physical -X).
 */
export function mapRotatedDelta(dx: number, dy: number, rotated = isCssLandscapeRotated()): { dx: number; dy: number } {
  if (!rotated) return { dx, dy }
  return { dx: dy, dy: -dx }
}

/**
 * Call inside a trusted user gesture (Start / Continue / Enter) on touch devices
 * to enter fullscreen and lock the screen into native landscape if supported.
 */
export function requestLandscapeMode(): void {
  if (!isTouchPhone() || typeof document === 'undefined') return

  const docEl = document.documentElement
  const lockOrientation = () => {
    const orientation = (window.screen?.orientation ?? null) as LockableOrientation | null
    if (orientation && typeof orientation.lock === 'function') {
      void orientation.lock('landscape').catch(() => {
        syncAutoLandscape()
      })
    } else {
      syncAutoLandscape()
    }
  }

  if (!document.fullscreenElement && typeof docEl.requestFullscreen === 'function') {
    void docEl.requestFullscreen().then(lockOrientation, lockOrientation)
  } else {
    lockOrientation()
  }
  syncAutoLandscape()
}
