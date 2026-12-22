import type { CSSProperties } from 'react'
import { COPY } from '../../game/data/copy.vi'
import {
  FACTORY_SIX_ZONES,
  factorySixZoneIndex,
  isAdultSupervisedFactoryStep,
} from '../../game/data/schoolRooms'
import { nextStep } from '../../game/factory'
import { useActiveSave, useActiveScene } from '../../game/session'
import { HandPointerIcon } from '../zones/school/VeggieArt'

function ZoneGraphic({ id }: { id: 'receive' | 'prep' | 'color' | 'mix' | 'mold' | 'pack' }) {
  return (
    <svg viewBox="0 0 48 48" className="factory-four-svg" aria-hidden="true">
      {id === 'receive' && (
        <g>
          <rect x="8" y="22" width="32" height="16" rx="5" fill="#D8A76E" stroke="#3A2F26" strokeWidth="2.3" />
          <circle cx="18" cy="20" r="5" fill="#DC7A3D" stroke="#3A2F26" strokeWidth="2" />
          <circle cx="29" cy="19" r="5" fill="#D4473A" stroke="#3A2F26" strokeWidth="2" />
          <circle cx="24" cy="14" r="4.5" fill="#6EA863" stroke="#3A2F26" strokeWidth="1.8" />
        </g>
      )}
      {id === 'prep' && (
        <g>
          <path d="M12 24 C16 14 26 14 30 24 C26 34 16 34 12 24 Z" fill="#79B4CE" stroke="#3A2F26" strokeWidth="2.2" />
          <path d="M26 14 L38 26 L34 30 L22 18 Z" fill="#D9D3C7" stroke="#3A2F26" strokeWidth="2" />
        </g>
      )}
      {id === 'color' && (
        <g>
          <path d="M10 24 H38 C37 35 31 40 24 40 C17 40 11 35 10 24 Z" fill="#D89A68" stroke="#3A2F26" strokeWidth="2.3" />
          <circle cx="19" cy="21" r="4" fill="#DC7A3D" stroke="#3A2F26" strokeWidth="1.8" />
          <circle cx="29" cy="21" r="4" fill="#DFA93B" stroke="#3A2F26" strokeWidth="1.8" />
        </g>
      )}
      {id === 'mix' && (
        <g>
          <path d="M11 22 H37 V32 C37 37 32 40 24 40 C16 40 11 37 11 32 Z" fill="#6F5B4E" stroke="#3A2F26" strokeWidth="2.3" />
          <ellipse cx="24" cy="22" rx="13" ry="4" fill="#E6B84A" stroke="#3A2F26" strokeWidth="2" />
          <path d="M18 14 Q20 10 18 7 M24 13 Q26 9 24 6 M30 14 Q32 10 30 7" fill="none" stroke="#D87A4A" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {id === 'mold' && (
        <g>
          <path d="M12 10 L26 14 L23 20 L10 15 Z" fill="#C85C6F" stroke="#3A2F26" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 18 V29" stroke="#DC7A3D" strokeWidth="4" strokeLinecap="round" />
          <rect x="12" y="29" width="24" height="11" rx="3" fill="#E9D8B8" stroke="#3A2F26" strokeWidth="2.2" />
        </g>
      )}
      {id === 'pack' && (
        <g>
          <rect x="11" y="22" width="26" height="18" rx="4" fill="#F2E2BF" stroke="#3A2F26" strokeWidth="2.3" />
          <rect x="15" y="13" width="5" height="11" rx="2" fill="#DC7A3D" stroke="#3A2F26" strokeWidth="1.8" />
          <rect x="21.5" y="11" width="5" height="13" rx="2" fill="#D9A434" stroke="#3A2F26" strokeWidth="1.8" />
          <rect x="28" y="14" width="5" height="10" rx="2" fill="#5D9955" stroke="#3A2F26" strokeWidth="1.8" />
        </g>
      )}
    </svg>
  )
}

/**
 * Six-zone Crayon Factory workflow bar with explicit adult-supervision safety
 * indicators on steps involving blades, heat, or molten wax.
 */
export function FactoryFourStages() {
  const state = useActiveSave()
  const scene = useActiveScene()
  if (scene !== 'factory') return null

  const activeZone = factorySixZoneIndex(state.progress.factoryStepsDone.length)
  const currentStep = nextStep(state)
  const adultRequired = isAdultSupervisedFactoryStep(currentStep)

  return (
    <div className="factory-six-wrap">
      <nav className="hud-chip factory-four-bar factory-six-bar" aria-label={COPY['factory.six.label']}>
        {FACTORY_SIX_ZONES.map((zone, idx) => {
          const done = zone.index < activeZone
          const current = zone.index === activeZone
          return (
            <div key={zone.id} className="factory-four-item-wrap">
              <div
                className={`factory-four-step${done ? ' is-done' : current ? ' is-current' : ''}`}
                style={{ '--stage-accent': zone.accent } as CSSProperties}
                title={COPY[zone.labelKey]}
              >
                <ZoneGraphic id={zone.id} />
                <span className="factory-four-label">{COPY[zone.labelKey]}</span>
                {zone.adultSupervision && (
                  <span className="factory-adult-chip" aria-hidden="true">🛡️</span>
                )}
                {current && <HandPointerIcon className="factory-four-hand" />}
              </div>
              {idx < FACTORY_SIX_ZONES.length - 1 && (
                <span className="factory-four-arrow" aria-hidden="true">→</span>
              )}
            </div>
          )
        })}
      </nav>
      {currentStep !== null && (
        <div
          className="hud-chip factory-safety-banner"
          data-adult={adultRequired}
        >
          <span aria-hidden="true">{adultRequired ? '🛡️' : '🌟'}</span>
          <span>{COPY[adultRequired ? 'factory.safety.adult' : 'factory.safety.kid']}</span>
        </div>
      )}
    </div>
  )
}
