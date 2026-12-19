import { useMemo, useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import {
  DETECTIVE_SCENES,
  veggieById,
  type DetectiveSceneId,
  type HiddenItem,
  type VeggieId,
} from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { Button } from '../../common/Button'
import { VeggieArt } from './VeggieArt'

function countByVeggie(items: readonly HiddenItem[]): { veggie: VeggieId; total: number }[] {
  const map = new Map<VeggieId, number>()
  for (const item of items) {
    map.set(item.veggie, (map.get(item.veggie) ?? 0) + 1)
  }
  return Array.from(map.entries()).map(([veggie, total]) => ({ veggie, total }))
}

export function HiddenObjectRoom() {
  const settings = useGame((store) => store.state.settings)
  const [sceneId, setSceneId] = useState<DetectiveSceneId>('garden')
  const [foundIds, setFoundIds] = useState<string[]>([])
  const [spotlight, setSpotlight] = useState<HiddenItem | null>(null)
  const [hintItemId, setHintItemId] = useState<string | null>(null)

  const items = DETECTIVE_SCENES[sceneId]
  const targets = useMemo(() => countByVeggie(items), [items])
  const allFound = foundIds.length >= items.length

  function switchScene(next: DetectiveSceneId) {
    setSceneId(next)
    setFoundIds([])
    setSpotlight(null)
    setHintItemId(null)
  }

  function findItem(item: HiddenItem) {
    if (foundIds.includes(item.id)) return
    const next = [...foundIds, item.id]
    setFoundIds(next)
    setSpotlight(item)
    setHintItemId(null)
    playSfx(next.length >= items.length ? 'fanfare' : 'ting', settings)
  }

  function showHint() {
    const missing = items.find((item) => !foundIds.includes(item.id))
    if (missing) {
      playSfx('pop', settings)
      setHintItemId(missing.id)
    }
  }

  const spotlightInfo = spotlight ? veggieById(spotlight.veggie) : null

  return (
    <section className="mini-room detective-room" aria-label={COPY['detective.title']}>
      <header className="mini-room-header">
        <div>
          <h3>{COPY['detective.title']}</h3>
          <p>{COPY['detective.subtitle']}</p>
        </div>
        <div className="detective-scene-switch">
          <button
            type="button"
            className={`mini-tab-pill${sceneId === 'garden' ? ' is-active' : ''}`}
            onClick={() => switchScene('garden')}
          >
            {COPY['detective.scene.garden']}
          </button>
          <button
            type="button"
            className={`mini-tab-pill${sceneId === 'kitchen' ? ' is-active' : ''}`}
            onClick={() => switchScene('kitchen')}
          >
            {COPY['detective.scene.kitchen']}
          </button>
        </div>
      </header>

      <div className="detective-targets" aria-label={COPY['detective.targetLabel']}>
        {targets.map(({ veggie, total }) => {
          const info = veggieById(veggie)
          const foundCount = items.filter((item) => item.veggie === veggie && foundIds.includes(item.id)).length
          return (
            <span key={veggie} className={`detective-target-chip${foundCount >= total ? ' is-done' : ''}`}>
              <span className="choice-dot" style={{ background: info.swatch }} aria-hidden="true" />
              <span>{COPY[info.nameViKey]}</span>
              <strong>{foundCount}/{total}</strong>
            </span>
          )
        })}
        {!allFound && (
          <Button variant="plain" className="detective-hint-btn" onClick={showHint}>
            {COPY['detective.hintBtn']}
          </Button>
        )}
      </div>

      <div className="detective-canvas-wrap">
        <svg viewBox="0 0 640 360" className="detective-scene-svg" aria-hidden="true">
          {sceneId === 'garden' ? (
            <g>
              <rect width="640" height="220" fill="#B5E6FA" />
              <circle cx="556" cy="56" r="34" fill="#FFD95E" />
              <ellipse cx="140" cy="60" rx="54" ry="20" fill="#FFFFFF" opacity="0.88" />
              <ellipse cx="380" cy="48" rx="64" ry="22" fill="#FFFFFF" opacity="0.88" />
              <rect y="188" width="640" height="172" fill="#7ED36A" />
              {/* Garden fence */}
              {[30, 90, 150, 210, 270, 330, 390, 450, 510, 570].map((x) => (
                <rect key={x} x={x} y="148" width="22" height="58" rx="6" fill="#F2D7A4" stroke="#8C6239" strokeWidth="2" />
              ))}
              <rect x="14" y="166" width="612" height="10" fill="#E3BE82" stroke="#8C6239" strokeWidth="2" />
              {/* Trees & leafy trellises */}
              <circle cx="192" cy="126" r="62" fill="#4BAE4F" stroke="#2D6E33" strokeWidth="3" />
              <circle cx="464" cy="116" r="66" fill="#46A64D" stroke="#2D6E33" strokeWidth="3" />
              {/* Soil beds & bushes */}
              <ellipse cx="105" cy="285" rx="82" ry="34" fill="#5CB85C" stroke="#2D6E33" strokeWidth="2.5" />
              <ellipse cx="330" cy="306" rx="130" ry="38" fill="#8C5D3C" stroke="#5A3921" strokeWidth="2.5" />
              <ellipse cx="545" cy="272" rx="76" ry="38" fill="#52B256" stroke="#2D6E33" strokeWidth="2.5" />
              <circle cx="252" cy="282" r="34" fill="#63C75A" />
              <circle cx="430" cy="296" r="36" fill="#63C75A" />
            </g>
          ) : (
            <g>
              {/* Sunny kitchen wall & window */}
              <rect width="640" height="230" fill="#FFF1CF" />
              <rect x="240" y="28" width="160" height="110" rx="12" fill="#B5E6FA" stroke="#B37C56" strokeWidth="6" />
              <line x1="320" y1="28" x2="320" y2="138" stroke="#B37C56" strokeWidth="5" />
              <line x1="240" y1="84" x2="400" y2="84" stroke="#B37C56" strokeWidth="5" />
              {/* Shelves */}
              <rect x="44" y="138" width="160" height="14" rx="5" fill="#C98D59" stroke="#7A4E2D" strokeWidth="2" />
              <rect x="436" y="138" width="160" height="14" rx="5" fill="#C98D59" stroke="#7A4E2D" strokeWidth="2" />
              {/* Countertop & wooden baskets */}
              <rect y="218" width="640" height="142" fill="#F2C88D" stroke="#9C6A3E" strokeWidth="3" />
              <rect x="70" y="232" width="110" height="62" rx="14" fill="#D49558" stroke="#7A4E2D" strokeWidth="3" />
              <rect x="240" y="246" width="120" height="68" rx="14" fill="#E36D5B" stroke="#7A3228" strokeWidth="3" />
              <rect x="442" y="220" width="136" height="90" rx="16" fill="#68B8E8" stroke="#2C698D" strokeWidth="3" />
            </g>
          )}
        </svg>

        {/* Interactive hidden items layered over the scene with generous touch hitboxes */}
        <div className="detective-items-layer">
          {items.map((item) => {
            const info = veggieById(item.veggie)
            const found = foundIds.includes(item.id)
            const hinted = hintItemId === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`detective-item-btn${found ? ' is-found' : ''}${hinted ? ' is-hinted' : ''}`}
                style={{
                  left: `${(item.x / 640) * 100}%`,
                  top: `${(item.y / 360) * 100}%`,
                  transform: `translate(-50%, -50%) scale(${item.scale}) rotate(${item.rotate}deg)`,
                }}
                aria-label={COPY[info.nameViKey]}
                disabled={found}
                onClick={() => findItem(item)}
              >
                <VeggieArt veggie={item.veggie} className="detective-item-art" smiling={found} />
                {found && <span className="detective-sparkle" aria-hidden="true">✦</span>}
              </button>
            )
          })}
        </div>
      </div>

      {spotlightInfo && (
        <div className="detective-discovery" role="status" aria-live="polite">
          <VeggieArt veggie={spotlightInfo.id} className="detective-discovery-art" />
          <div>
            <strong>
              {COPY['detective.ting']} {COPY[spotlightInfo.nameViKey]} ({COPY[spotlightInfo.nameEnKey]})
            </strong>
            <p>{COPY[spotlightInfo.factKey]}</p>
          </div>
        </div>
      )}

      {allFound && (
        <div className="mini-room-footer">
          <span className="mini-feedback" role="status" aria-live="polite">
            {COPY['detective.complete']}
          </span>
          <Button onClick={() => switchScene(sceneId)}>{COPY['school.replay']}</Button>
        </div>
      )}
    </section>
  )
}
