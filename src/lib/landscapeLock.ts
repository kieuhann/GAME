/**
 * Automatic mobile landscape orientation controller:
 * 1. Reliably detects phones/tablets across Android Chrome, Samsung Internet,
 *    iOS Safari, and in-app browsers (Zalo/Messenger/etc.).
 * 2. On play gestures, requests fullscreen + native `screen.orientation.lock('landscape')`
 *    when the browser supports it (Android Chrome/Edge).
 * 3. Whenever a touch phone viewport is still portrait (initial load, iOS Safari,
 *    or non-fullscreen browsers), immediately activates 90° CW CSS auto-landscape
 *    (`data-auto-landscape="true"`) using exact viewport pixel dimensions and
 *    remaps touch deltas for joystick, camera orbit, and studio drawing.
 */

interface LockableOrientation {
  lock?: (orientation: string) => Promise<void>
}

interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void
}

export function isTouchPhone(): boolean {
  if (typeof window === 'undefined') return false
  const hasTouch = (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0) || 'ontouchstart' in window
  const coarse = typeof window.matchMedia === 'function'
    && window.matchMedia('(pointer: coarse), (any-pointer: coarse), (hover: none)').matches
  const mobileUa = typeof navigator !== 'undefined'
    && /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(navigator.userAgent ?? '')
  const smallSide = Math.min(window.innerWidth || 0, window.innerHeight || 0)
  return (hasTouch || coarse || mobileUa) && smallSide > 0 && smallSide <= 1024
}

export function isPortraitViewport(): boolean {
  if (typeof window === 'undefined') return false
  const width = window.visualViewport?.width ?? window.innerWidth
  const height = window.visualViewport?.height ?? window.innerHeight
  return height > width
}

/** Syncs `data-touch-mobile`, `data-auto-landscape`, and exact viewport size CSS vars on `<html>`. */
export function syncAutoLandscape(): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') return false
  const root = document.documentElement
  const touchMobile = isTouchPhone()

  if (touchMobile) root.dataset.touchMobile = 'true'
  else delete root.dataset.touchMobile

  const width = Math.round(Math.max(window.innerWidth || 0, document.documentElement.clientWidth || 0))
  const height = Math.round(Math.max(window.innerHeight || 0, document.documentElement.clientHeight || 0))
  const shouldRotate = touchMobile && height > width

  if (shouldRotate) {
    root.style.setProperty('--vp-w', `${width}px`)
    root.style.setProperty('--vp-h', `${height}px`)
    root.dataset.autoLandscape = 'true'
  } else {
    root.style.removeProperty('--vp-w')
    root.style.removeProperty('--vp-h')
    delete root.dataset.autoLandscape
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

  const docEl = document.documentElement as FullscreenElement
  const lockOrientation = () => {
    const orientation = (window.screen?.orientation ?? null) as LockableOrientation | null
    if (orientation && typeof orientation.lock === 'function') {
      void orientation.lock('landscape').then(() => {
        syncAutoLandscape()
      }).catch(() => {
        syncAutoLandscape()
      })
    } else {
      syncAutoLandscape()
    }
  }

  if (!document.fullscreenElement) {
    if (typeof docEl.requestFullscreen === 'function') {
      void docEl.requestFullscreen().then(lockOrientation, lockOrientation)
    } else if (typeof docEl.webkitRequestFullscreen === 'function') {
      try {
        void Promise.resolve(docEl.webkitRequestFullscreen()).then(lockOrientation, lockOrientation)
      } catch {
        lockOrientation()
      }
    } else {
      lockOrientation()
    }
  } else {
    lockOrientation()
  }
  syncAutoLandscape()
}
