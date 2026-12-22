import { useSyncExternalStore } from 'react'
import { COPY } from '../../game/data/copy.vi'
import { useGame } from '../../game/store'
import { isBgmEnabled, setBgmEnabled, subscribeBgm } from '../../lib/bgm'

/** Clean icon-only speaker button for toggling gentle background music & sound. */
export function BgmToggle() {
  const settings = useGame((store) => store.state.settings)
  const enabled = useSyncExternalStore(subscribeBgm, isBgmEnabled, isBgmEnabled)
  const active = enabled && !settings.muted && settings.volume > 0

  function toggle() {
    if (settings.muted) {
      useGame.getState().setSave((save) => ({
        ...save,
        settings: { ...save.settings, muted: false },
      }))
      setBgmEnabled(true, { ...settings, muted: false })
      return
    }
    setBgmEnabled(!enabled, settings)
  }

  return (
    <button
      type="button"
      className="hud-chip hud-bgm-toggle"
      aria-pressed={active}
      aria-label={COPY['hud.bgmToggle']}
      title={COPY[active ? 'hud.bgmOn' : 'hud.bgmOff']}
      onClick={toggle}
    >
      <svg viewBox="0 0 28 28" className="hud-speaker-svg" aria-hidden="true">
        <path
          d="M5 11.2 H9.4 L15.2 6.5 V21.5 L9.4 16.8 H5 A1.5 1.5 0 0 1 3.5 15.3 V12.7 A1.5 1.5 0 0 1 5 11.2 Z"
          fill="currentColor"
        />
        {active ? (
          <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18.5 10.6 C20.2 12.4 20.2 15.6 18.5 17.4" />
            <path d="M21.4 8.2 C24.3 11.2 24.3 16.8 21.4 19.8" />
          </g>
        ) : (
          <path
            d="M18.6 10.2 L24.2 17.8 M24.2 10.2 L18.6 17.8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  )
}
