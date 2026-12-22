import { useEffect, useRef, useState } from 'react'
import { COPY, type CopyKey } from '../../game/data/copy.vi'
import { idleHintKey, zoneHintKey } from '../../game/data/schoolRooms'
import { nextStep } from '../../game/factory'
import { useActiveSave, useSession } from '../../game/session'
import { isUnlocked } from '../../game/world'
import { Button } from '../common/Button'
import { NotebookIcon } from '../common/NotebookIcon'
import { HandPointerIcon } from '../zones/school/VeggieArt'

const IDLE_HINT_MS = 16000
const ZONE_BANNER_MS = 7500

/**
 * Contextual guidance buddy:
 * 1. Greets the player with a short tip when arriving near a zone or entering the factory.
 * 2. Offers an encouraging next-step hint if the player stays idle for a while.
 * Uses only `setTimeout` (never `setInterval`) so interval-faked tests stay clean.
 */
export function ZoneGuideHint({ tutorialOpen }: { tutorialOpen: boolean }) {
  const save = useActiveSave()
  const nearbyZone = useSession((session) => session.nearbyZone)
  const panelOpen = useSession((session) => session.panel !== null)
  const frameloop = useSession((session) => session.frameloop)
  const sceneId = save.world.sceneId
  const chapter = save.quest.chapter
  const step = nextStep(save)
  const [activeHint, setActiveHint] = useState<{ key: CopyKey; kind: 'zone' | 'idle' } | null>(null)
  const lastZoneRef = useRef<string | null>(null)
  const lastSceneRef = useRef(sceneId)

  // Zone arrival guidance when approaching a village landmark.
  useEffect(() => {
    if (tutorialOpen || panelOpen || frameloop !== 'always') return
    if (nearbyZone === null || nearbyZone === 'plaza') {
      lastZoneRef.current = null
      return
    }
    const unlocked = isUnlocked(save, nearbyZone)
    const token = `${nearbyZone}:${unlocked}`
    if (lastZoneRef.current === token) return
    lastZoneRef.current = token
    const key = zoneHintKey(nearbyZone, unlocked)
    if (!key) return
    setActiveHint({ key, kind: 'zone' })
    const timer = window.setTimeout(() => {
      setActiveHint((current) => current?.key === key ? null : current)
    }, ZONE_BANNER_MS)
    return () => window.clearTimeout(timer)
  }, [nearbyZone, tutorialOpen, panelOpen, frameloop, save])

  // Scene arrival guidance when entering the factory interior.
  useEffect(() => {
    if (lastSceneRef.current === sceneId) return
    lastSceneRef.current = sceneId
    if (sceneId !== 'factory' || tutorialOpen || panelOpen) return
    setActiveHint({ key: 'hint.zone.factory', kind: 'zone' })
    const timer = window.setTimeout(() => {
      setActiveHint((current) => current?.key === 'hint.zone.factory' ? null : current)
    }, ZONE_BANNER_MS)
    return () => window.clearTimeout(timer)
  }, [sceneId, tutorialOpen, panelOpen])

  // Idle guidance when the player hasn't interacted for a while.
  useEffect(() => {
    if (tutorialOpen || panelOpen || frameloop !== 'always') return
    let timer: ReturnType<typeof setTimeout> | null = null

    const arm = () => {
      if (timer !== null) clearTimeout(timer)
      timer = setTimeout(() => {
        setActiveHint({ key: idleHintKey(save, step), kind: 'idle' })
      }, IDLE_HINT_MS)
    }

    const onActivity = () => {
      setActiveHint((current) => current?.kind === 'idle' ? null : current)
      arm()
    }

    arm()
    window.addEventListener('keydown', onActivity, { passive: true })
    window.addEventListener('pointerdown', onActivity, { passive: true })
    return () => {
      if (timer !== null) clearTimeout(timer)
      window.removeEventListener('keydown', onActivity)
      window.removeEventListener('pointerdown', onActivity)
    }
  }, [tutorialOpen, panelOpen, frameloop, chapter, sceneId, save, step])

  if (tutorialOpen || panelOpen || activeHint === null) return null

  return (
    <aside
      className="hud-chip hud-context-hint"
      data-kind={activeHint.kind}
      aria-label={COPY['hint.label']}
      role="status"
      aria-live="polite"
    >
      <NotebookIcon name={activeHint.kind === 'idle' ? 'compass' : 'carrot'} />
      <p>{COPY[activeHint.key]}</p>
      {activeHint.kind === 'idle' && <HandPointerIcon className="hint-hand-icon" />}
      <Button variant="plain" onClick={() => setActiveHint(null)}>
        {COPY['hint.dismiss']}
      </Button>
    </aside>
  )
}
