import { useSyncExternalStore } from 'react'
import { COPY } from '../../game/data/copy.vi'
import { useGame } from '../../game/store'
import { isBgmEnabled, setBgmEnabled, subscribeBgm } from '../../lib/bgm'

export function BgmToggle() {
  const settings = useGame((store) => store.state.settings)
  const enabled = useSyncExternalStore(subscribeBgm, isBgmEnabled, isBgmEnabled)
  const active = enabled && !settings.muted && settings.volume > 0

  return (
    <button
      type="button"
      className="hud-chip hud-bgm-toggle"
      aria-pressed={active}
      aria-label={COPY['hud.bgmToggle']}
      title={COPY[active ? 'hud.bgmOn' : 'hud.bgmOff']}
      onClick={() => setBgmEnabled(!enabled, settings)}
    >
      <span className="hud-bgm-icon" aria-hidden="true">{active ? '♪' : '✕'}</span>
      <span className="hud-bgm-label">{COPY[active ? 'hud.bgmOn' : 'hud.bgmOff']}</span>
    </button>
  )
}
