import { useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { ECO_WASTE_ITEMS, type WasteBinId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { Button } from '../../common/Button'

const BINS: readonly { id: WasteBinId; labelKey: 'school.eco.bin.organic' | 'school.eco.bin.recycle' | 'school.eco.bin.other'; color: string }[] = [
  { id: 'organic', labelKey: 'school.eco.bin.organic', color: '#5D9955' },
  { id: 'recycle', labelKey: 'school.eco.bin.recycle', color: '#5E9AC0' },
  { id: 'other', labelKey: 'school.eco.bin.other', color: '#D9A434' },
]

/**
 * Interactive Environment Classroom ("Lớp học Môi trường"):
 * Waste sorting mini-game (Organic / Recycle / Other) + tree & water saving tip.
 */
export function EcoClassRoom() {
  const settings = useGame((store) => store.state.settings)
  const [index, setIndex] = useState(0)
  const [feedback, setFeedback] = useState<'ok' | 'retry' | null>(null)
  const finished = index >= ECO_WASTE_ITEMS.length
  const item = ECO_WASTE_ITEMS[index]

  function chooseBin(bin: WasteBinId) {
    if (!item || finished) return
    if (item.bin === bin) {
      playSfx(index + 1 >= ECO_WASTE_ITEMS.length ? 'fanfare' : 'correct', settings)
      setFeedback('ok')
      setIndex((i) => i + 1)
    } else {
      playSfx('wrong', settings)
      setFeedback('retry')
    }
  }

  return (
    <section className="eco-class-box" aria-label={COPY['school.eco.title']}>
      <div className="eco-class-head">
        <h4>{COPY['school.eco.title']}</h4>
        <p>{COPY['school.eco.subtitle']}</p>
      </div>

      {finished ? (
        <div className="eco-done-box" role="status" aria-live="polite">
          <strong>{COPY['school.eco.done']}</strong>
          <Button variant="plain" onClick={() => { setIndex(0); setFeedback(null) }}>
            {COPY['school.replay']}
          </Button>
        </div>
      ) : (
        <>
          <div className="eco-current-item">
            <span className="eco-item-emoji" aria-hidden="true">{item?.emoji}</span>
            <strong>{item ? COPY[item.labelKey] : ''}</strong>
            <span className="mini-pill">{index + 1}/{ECO_WASTE_ITEMS.length}</span>
          </div>

          <div className="eco-bins-row">
            {BINS.map((bin) => (
              <button
                key={bin.id}
                type="button"
                className="eco-bin-btn"
                style={{ borderColor: bin.color }}
                onClick={() => chooseBin(bin.id)}
              >
                <span className="eco-bin-cap" style={{ background: bin.color }} aria-hidden="true" />
                <span>{COPY[bin.labelKey]}</span>
              </button>
            ))}
          </div>
        </>
      )}

      <p className="eco-water-tip">{COPY['school.eco.tipWater']}</p>
      {feedback && !finished && (
        <p className="mini-feedback" role="status" aria-live="polite">
          {COPY[feedback === 'ok' ? 'school.eco.ok' : 'school.eco.retry']}
        </p>
      )}
    </section>
  )
}
