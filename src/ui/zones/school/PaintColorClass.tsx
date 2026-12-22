import { useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { VEGGIES, type VeggieId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { VeggieArt } from './VeggieArt'

type PaintRegion = 'sun' | 'roof' | 'wall' | 'tree' | 'flower'

const INITIAL_COLORS: Record<PaintRegion, string> = {
  sun: '#F7EFE0',
  roof: '#F7EFE0',
  wall: '#F7EFE0',
  tree: '#F7EFE0',
  flower: '#F7EFE0',
}

const PAINT_VEGGIES: readonly VeggieId[] = ['turmeric', 'carrot', 'gac', 'beetroot', 'spinach', 'cacao']

/**
 * Icon-first Natural Pigment Mixing & Coloring mini-studio inside
 * the "Lớp Pha Màu & Tô Tranh" classroom. Minimal text, pure visual play!
 */
export function PaintColorStudio() {
  const settings = useGame((store) => store.state.settings)
  const [selectedVeggie, setSelectedVeggie] = useState<VeggieId>('turmeric')
  const [fills, setFills] = useState<Record<PaintRegion, string>>(INITIAL_COLORS)

  const activeInfo = VEGGIES.find((v) => v.id === selectedVeggie) ?? VEGGIES[0]!

  function pickPigment(id: VeggieId) {
    playSfx('stir', settings)
    setSelectedVeggie(id)
  }

  function paint(region: PaintRegion) {
    playSfx('pop', settings)
    setFills((prev) => ({ ...prev, [region]: activeInfo.swatch }))
  }

  function resetCanvas() {
    playSfx('click', settings)
    setFills(INITIAL_COLORS)
  }

  return (
    <div className="paint-studio-box" aria-label={COPY['school.paint.mix']}>
      <div className="paint-pigment-row">
        {PAINT_VEGGIES.map((id) => {
          const info = VEGGIES.find((v) => v.id === id)!
          const active = selectedVeggie === id
          return (
            <button
              key={id}
              type="button"
              className={`paint-pigment-btn${active ? ' is-active' : ''}`}
              style={{ borderColor: active ? info.swatch : undefined }}
              aria-label={COPY[info.nameViKey]}
              aria-pressed={active}
              onClick={() => pickPigment(id)}
            >
              <VeggieArt veggie={id} className="paint-pigment-art" smiling={false} />
              <span className="paint-swatch-dot" style={{ background: info.swatch }} aria-hidden="true" />
            </button>
          )
        })}
        <button
          type="button"
          className="paint-reset-icon"
          aria-label={COPY['school.paint.reset']}
          title={COPY['school.paint.reset']}
          onClick={resetCanvas}
        >
          ↺
        </button>
      </div>

      {/* Tap any region of the storybook cottage scene to color with natural pigment */}
      <svg viewBox="0 0 360 190" className="paint-coloring-svg" role="img" aria-label={COPY['school.class.paint']}>
        <rect width="360" height="190" rx="14" fill="#EFF7FA" />
        <rect y="138" width="360" height="52" fill="#D3E7C8" />
        {/* Sun */}
        <circle
          cx="58"
          cy="46"
          r="24"
          fill={fills.sun}
          stroke="#3A2F26"
          strokeWidth="2.8"
          className="paint-region"
          onClick={() => paint('sun')}
        />
        {/* Tree canopy */}
        <rect x="278" y="106" width="16" height="38" rx="4" fill="#9A6B49" stroke="#3A2F26" strokeWidth="2.4" />
        <circle
          cx="286"
          cy="82"
          r="34"
          fill={fills.tree}
          stroke="#3A2F26"
          strokeWidth="2.8"
          className="paint-region"
          onClick={() => paint('tree')}
        />
        {/* Cottage wall & roof */}
        <rect
          x="126"
          y="88"
          width="96"
          height="58"
          rx="6"
          fill={fills.wall}
          stroke="#3A2F26"
          strokeWidth="2.8"
          className="paint-region"
          onClick={() => paint('wall')}
        />
        <polygon
          points="114,90 174,40 234,90"
          fill={fills.roof}
          stroke="#3A2F26"
          strokeWidth="2.8"
          strokeLinejoin="round"
          className="paint-region"
          onClick={() => paint('roof')}
        />
        <rect x="162" y="112" width="24" height="34" rx="4" fill="#C9A378" stroke="#3A2F26" strokeWidth="2.2" />
        {/* Flower */}
        <line x1="70" y1="128" x2="70" y2="152" stroke="#4F8A4D" strokeWidth="3.5" strokeLinecap="round" />
        <circle
          cx="70"
          cy="118"
          r="15"
          fill={fills.flower}
          stroke="#3A2F26"
          strokeWidth="2.6"
          className="paint-region"
          onClick={() => paint('flower')}
        />
        <circle cx="70" cy="118" r="5" fill="#E6B84A" />
      </svg>
    </div>
  )
}
