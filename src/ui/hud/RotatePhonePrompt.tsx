import { useState } from 'react'
import { COPY } from '../../game/data/copy.vi'

/**
 * Shown purely via CSS on touch phones in portrait orientation:
 * displays an animated rotating-phone icon nudging the player to turn
 * horizontally for the best landscape experience, with a dismiss icon button.
 */
export function RotatePhonePrompt() {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <aside className="rotate-phone-overlay" aria-label={COPY['mobile.rotateLabel']}>
      <div className="rotate-phone-card">
        <svg viewBox="0 0 96 96" className="rotate-phone-svg" aria-hidden="true">
          {/* Portrait phone turning into landscape */}
          <rect x="28" y="18" width="28" height="48" rx="6" fill="#FAF3E3" stroke="#3A2F26" strokeWidth="3" className="rotate-phone-device" />
          <circle cx="42" cy="58" r="2.5" fill="#3A2F26" className="rotate-phone-device" />
          {/* Curved rotation arrow */}
          <path d="M62 24 A26 26 0 0 1 74 52" fill="none" stroke="#D87A4A" strokeWidth="4" strokeLinecap="round" />
          <polygon points="74,56 67,46 80,47" fill="#D87A4A" />
        </svg>
        <button
          type="button"
          className="rotate-phone-dismiss"
          aria-label={COPY['mobile.rotateSkip']}
          onClick={() => setDismissed(true)}
        >
          ✓
        </button>
      </div>
    </aside>
  )
}
