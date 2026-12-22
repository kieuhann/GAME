import { useEffect, type CSSProperties, type ReactNode } from 'react'
import { useGame } from '../game/store'
import { pauseBgm, startBgm, updateBgmSettings } from '../lib/bgm'
import { syncAutoLandscape } from '../lib/landscapeLock'
import { themeVariables } from '../theme'

export function Providers({ children }: { children: ReactNode }) {
  const settings = useGame((store) => store.state.settings)
  const { reducedMotion, muted, volume } = settings

  useEffect(() => {
    updateBgmSettings({ muted, volume })
  }, [muted, volume])

  useEffect(() => {
    const unlock = () => {
      const latest = useGame.getState().state.settings
      startBgm({ muted: latest.muted, volume: latest.volume })
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') pauseBgm()
      else unlock()
    }
    const onResize = () => {
      syncAutoLandscape()
    }
    syncAutoLandscape()
    window.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlock, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onResize, { passive: true })
    window.visualViewport?.addEventListener('resize', onResize, { passive: true })
    document.addEventListener('fullscreenchange', onResize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onResize)
      window.visualViewport?.removeEventListener('resize', onResize)
      document.removeEventListener('fullscreenchange', onResize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <div className="app-shell" data-reduced-motion={reducedMotion} style={themeVariables as CSSProperties}>
      {children}
    </div>
  )
}
