import type { CSSProperties } from 'react'
import { COPY } from '../../game/data/copy.vi'
import { FACTORY_FOUR_STAGES, factoryFourStageIndex } from '../../game/data/schoolRooms'
import { useActiveSave, useActiveScene } from '../../game/session'
import { HandPointerIcon } from '../zones/school/VeggieArt'

function StageGraphic({ id }: { id: 'crush' | 'cook' | 'pour' | 'cool' }) {
  return (
    <svg viewBox="0 0 48 48" className="factory-four-svg" aria-hidden="true">
      {id === 'crush' && (
        <g>
          {/* Mortar & crushed veggie pigment */}
          <path d="M10 24 H38 C37 35 31 40 24 40 C17 40 11 35 10 24 Z" fill="#D89A68" stroke="#3A2F26" strokeWidth="2.4" />
          <path d="M27 10 L33 14 L25 25 L20 22 Z" fill="#A6744C" stroke="#3A2F26" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="19" cy="21" r="4" fill="#DC7A3D" stroke="#3A2F26" strokeWidth="1.8" />
          <circle cx="29" cy="22" r="3.5" fill="#A83856" stroke="#3A2F26" strokeWidth="1.8" />
        </g>
      )}
      {id === 'cook' && (
        <g>
          {/* Warm beeswax / cacao butter melting cauldron */}
          <path d="M11 22 H37 V32 C37 37 32 40 24 40 C16 40 11 37 11 32 Z" fill="#6F5B4E" stroke="#3A2F26" strokeWidth="2.4" />
          <ellipse cx="24" cy="22" rx="13" ry="4" fill="#E6B84A" stroke="#3A2F26" strokeWidth="2" />
          <path d="M18 14 Q20 10 18 7 M24 13 Q26 9 24 6 M30 14 Q32 10 30 7" fill="none" stroke="#D87A4A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {id === 'pour' && (
        <g>
          {/* Pouring wax into crayon molds */}
          <path d="M12 10 L26 14 L23 20 L10 15 Z" fill="#C85C6F" stroke="#3A2F26" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 18 V29" stroke="#DC7A3D" strokeWidth="4" strokeLinecap="round" />
          <rect x="12" y="29" width="24" height="11" rx="3" fill="#E9D8B8" stroke="#3A2F26" strokeWidth="2.3" />
          <line x1="20" y1="29" x2="20" y2="40" stroke="#3A2F26" strokeWidth="2" />
          <line x1="28" y1="29" x2="28" y2="40" stroke="#3A2F26" strokeWidth="2" />
        </g>
      )}
      {id === 'cool' && (
        <g>
          {/* Cooling breeze + finished eco-crayon box */}
          <rect x="11" y="22" width="26" height="18" rx="4" fill="#F2E2BF" stroke="#3A2F26" strokeWidth="2.4" />
          <rect x="15" y="13" width="5" height="11" rx="2" fill="#DC7A3D" stroke="#3A2F26" strokeWidth="1.8" />
          <rect x="21.5" y="11" width="5" height="13" rx="2" fill="#D9A434" stroke="#3A2F26" strokeWidth="1.8" />
          <rect x="28" y="14" width="5" height="10" rx="2" fill="#5D9955" stroke="#3A2F26" strokeWidth="1.8" />
          <path d="M8 10 Q13 8 15 11 M34 9 Q39 7 41 11" fill="none" stroke="#5E9AC0" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

/**
 * Four-step left-to-right visual crayon process strip shown in the Factory HUD:
 * (1) Crush veggies -> (2) Melt beeswax/cacao + pigment -> (3) Pour mold -> (4) Cool & get crayons.
 */
export function FactoryFourStages() {
  const state = useActiveSave()
  const scene = useActiveScene()
  if (scene !== 'factory') return null

  const activeStage = factoryFourStageIndex(state.progress.factoryStepsDone.length)

  return (
    <nav className="hud-chip factory-four-bar" aria-label={COPY['factory.four.label']}>
      {FACTORY_FOUR_STAGES.map((stage, idx) => {
        const done = stage.index < activeStage
        const current = stage.index === activeStage
        return (
          <div key={stage.id} className="factory-four-item-wrap">
            <div
              className={`factory-four-step${done ? ' is-done' : current ? ' is-current' : ''}`}
              style={{ '--stage-accent': stage.accent } as CSSProperties}
              title={COPY[stage.labelKey]}
            >
              <StageGraphic id={stage.id} />
              <span className="factory-four-label">{COPY[stage.labelKey]}</span>
              {current && <HandPointerIcon className="factory-four-hand" />}
            </div>
            {idx < FACTORY_FOUR_STAGES.length - 1 && (
              <span className="factory-four-arrow" aria-hidden="true">→</span>
            )}
          </div>
        )
      })}
    </nav>
  )
}
