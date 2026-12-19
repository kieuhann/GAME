import { useEffect, useRef, useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { RACE_QUESTIONS } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { Button } from '../../common/Button'
import { CrayonRacerArt, VeggieArt } from './VeggieArt'

export function SpeedRaceRoom() {
  const settings = useGame((store) => store.state.settings)
  const [index, setIndex] = useState(0)
  const [stars, setStars] = useState(0)
  const [jumping, setJumping] = useState(false)
  const [feedback, setFeedback] = useState<'jump' | 'wrong' | null>(null)
  const [finished, setFinished] = useState(false)
  const jumpTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const question = RACE_QUESTIONS[index] ?? RACE_QUESTIONS[0]!
  const progressPct = finished ? 100 : Math.round((index / RACE_QUESTIONS.length) * 100)

  useEffect(() => () => {
    if (jumpTimer.current !== null) clearTimeout(jumpTimer.current)
  }, [])

  function pickAnswer(optionId: string) {
    if (finished || jumping) return
    if (optionId === question.correctId) {
      playSfx('jump', settings)
      setJumping(true)
      setStars((s) => s + 2)
      setFeedback('jump')
      jumpTimer.current = setTimeout(() => {
        setJumping(false)
        if (index + 1 >= RACE_QUESTIONS.length) {
          setFinished(true)
          playSfx('fanfare', settings)
        } else {
          setIndex((i) => i + 1)
          setFeedback(null)
        }
      }, 650)
    } else {
      playSfx('wrong', settings)
      setFeedback('wrong')
    }
  }

  function replay() {
    if (jumpTimer.current !== null) clearTimeout(jumpTimer.current)
    setIndex(0)
    setStars(0)
    setJumping(false)
    setFeedback(null)
    setFinished(false)
  }

  return (
    <section className="mini-room race-room" aria-label={COPY['race.title']}>
      <header className="mini-room-header">
        <div>
          <h3>{COPY['race.title']}</h3>
          <p>{COPY['race.subtitle']}</p>
        </div>
        <div className="mini-score-pills">
          <span className="mini-pill">
            {COPY['race.progress']}: <strong>{finished ? RACE_QUESTIONS.length : index + 1}/{RACE_QUESTIONS.length}</strong>
          </span>
          <span className="mini-pill">
            ★ {COPY['race.stars']}: <strong>{stars}</strong>
          </span>
        </div>
      </header>

      <div className="race-track" aria-hidden="true">
        <div className="race-lane-stripes" />
        <div className="race-stars-row">
          {RACE_QUESTIONS.map((item, idx) => (
            <span
              key={item.id}
              className={`race-track-star${idx < index || finished ? ' is-collected' : ''}`}
            >
              ★
            </span>
          ))}
        </div>
        <div className="race-racer-slot" style={{ left: `${Math.min(82, Math.max(4, progressPct * 0.82))}%` }}>
          <CrayonRacerArt jumping={jumping} />
        </div>
        <span className="race-finish-flag">🏁</span>
      </div>

      {finished ? (
        <div className="race-finish-card" role="status" aria-live="polite">
          <h4>{COPY['race.winTitle']}</h4>
          <p>{COPY['race.winBody']}</p>
          <Button onClick={replay}>{COPY['school.replay']}</Button>
        </div>
      ) : (
        <div className="race-quiz-card">
          <div className="race-question-head">
            <VeggieArt veggie={question.veggie} className="race-veggie-art" />
            <p className="race-question-text">{COPY[question.promptKey]}</p>
          </div>
          <div className="race-options">
            {question.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className="race-option-btn"
                disabled={jumping}
                onClick={() => pickAnswer(opt.id)}
              >
                {opt.swatch && (
                  <span className="choice-dot" style={{ background: opt.swatch }} aria-hidden="true" />
                )}
                <span>{COPY[opt.labelKey]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mini-room-footer">
        <span className="mini-feedback" role="status" aria-live="polite">
          {feedback === 'jump'
            ? COPY['race.jumpFeedback']
            : feedback === 'wrong'
              ? COPY['race.wrongFeedback']
              : ''}
        </span>
      </div>
    </section>
  )
}
