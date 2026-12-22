import { useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { VEGGIES, type VeggieId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { Button } from '../../common/Button'
import { VeggieArt } from './VeggieArt'

const LAB_VEGGIES: readonly VeggieId[] = ['carrot', 'tomato', 'turmeric', 'beetroot', 'cabbage', 'cacao']

/**
 * Interactive Practice Lab ("Phòng Thực hành"):
 * Kids pick a real veggie, crush it into natural pigment, mix with wax,
 * and test-color a sample crayon drawing!
 */
export function PracticeLabRoom() {
  const settings = useGame((store) => store.state.settings)
  const [veggie, setVeggie] = useState<VeggieId>('carrot')
  const [crushed, setCrushed] = useState(false)
  const [painted, setPainted] = useState<string[]>([])

  const info = VEGGIES.find((v) => v.id === veggie) ?? VEGGIES[0]!

  function pickVeggie(id: VeggieId) {
    playSfx('click', settings)
    setVeggie(id)
    setCrushed(false)
  }

  function crush() {
    playSfx('stir', settings)
    setCrushed(true)
  }

  function paintPetal(idx: number) {
    if (!crushed) return
    playSfx('pop', settings)
    setPainted((prev) => {
      const next = [...prev]
      next[idx] = info.swatch
      return next
    })
  }

  return (
    <section className="lab-class-box" aria-label={COPY['school.lab.title']}>
      <h4>{COPY['school.lab.title']}</h4>
      <div className="lab-steps-grid">
        <div className="lab-step-card">
          <strong>{COPY['school.lab.step1']}</strong>
          <div className="lab-veggie-row">
            {LAB_VEGGIES.map((id) => {
              const v = VEGGIES.find((item) => item.id === id)!
              return (
                <button
                  key={id}
                  type="button"
                  className={`paint-pigment-btn${veggie === id ? ' is-active' : ''}`}
                  aria-label={COPY[v.nameViKey]}
                  onClick={() => pickVeggie(id)}
                >
                  <VeggieArt veggie={id} className="paint-pigment-art" smiling={false} />
                </button>
              )
            })}
          </div>
        </div>

        <div className="lab-step-card">
          <strong>{COPY['school.lab.step2']}</strong>
          <div className="lab-mix-bowl" style={{ background: crushed ? info.swatch : '#F2E5CB' }}>
            <VeggieArt veggie={veggie} className="lab-bowl-art" />
          </div>
          <Button variant={crushed ? 'plain' : 'accent'} onClick={crush}>
            {COPY['school.lab.crush']}
          </Button>
        </div>

        <div className="lab-step-card">
          <strong>{COPY['school.lab.step3']}</strong>
          <svg viewBox="0 0 140 120" className="lab-flower-svg" role="img" aria-label={COPY['school.lab.step3']}>
            {[
              { cx: 70, cy: 30 },
              { cx: 102, cy: 52 },
              { cx: 90, cy: 90 },
              { cx: 50, cy: 90 },
              { cx: 38, cy: 52 },
            ].map((p, idx) => (
              <circle
                key={idx}
                cx={p.cx}
                cy={p.cy}
                r="20"
                fill={painted[idx] ?? '#FAF3E3'}
                stroke="#3A2F26"
                strokeWidth="2.4"
                className="paint-region"
                onClick={() => paintPetal(idx)}
              />
            ))}
            <circle cx="70" cy="62" r="16" fill="#E6B84A" stroke="#3A2F26" strokeWidth="2.4" />
          </svg>
        </div>
      </div>
      {crushed && (
        <p className="mini-feedback" role="status" aria-live="polite">{COPY['school.lab.ready']}</p>
      )}
    </section>
  )
}
