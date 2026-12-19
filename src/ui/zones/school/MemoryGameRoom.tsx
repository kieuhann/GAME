import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import {
  buildMemoryDeck,
  isMemoryMatch,
  veggieById,
  type MemoryCard,
  type MemoryMode,
} from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { Button } from '../../common/Button'
import { MoodMascot, VeggieArt } from './VeggieArt'

type Mood = 'idle' | 'happy' | 'oops' | 'win'

export function MemoryGameRoom() {
  const settings = useGame((store) => store.state.settings)
  const [mode, setMode] = useState<MemoryMode>('english')
  const [seed, setSeed] = useState(7)
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildMemoryDeck('english', 7))
  const [flipped, setFlipped] = useState<string[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const [mood, setMood] = useState<Mood>('idle')
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const totalPairs = deck.length / 2
  const matchedPairs = matched.length / 2
  const won = matchedPairs >= totalPairs

  useEffect(() => () => {
    if (lockTimer.current !== null) clearTimeout(lockTimer.current)
  }, [])

  function resetGame(nextMode: MemoryMode, nextSeed = seed + 3) {
    if (lockTimer.current !== null) clearTimeout(lockTimer.current)
    setMode(nextMode)
    setSeed(nextSeed)
    setDeck(buildMemoryDeck(nextMode, nextSeed))
    setFlipped([])
    setMatched([])
    setMoves(0)
    setMood('idle')
  }

  function flipCard(card: MemoryCard) {
    if (flipped.length >= 2 || flipped.includes(card.id) || matched.includes(card.id)) return
    playSfx('click', settings)
    const nextFlipped = [...flipped, card.id]
    setFlipped(nextFlipped)
    if (nextFlipped.length < 2) return

    setMoves((m) => m + 1)
    const first = deck.find((item) => item.id === nextFlipped[0])
    const second = deck.find((item) => item.id === nextFlipped[1])
    if (!first || !second) return

    if (isMemoryMatch(first, second)) {
      const nextMatched = [...matched, first.id, second.id]
      setMatched(nextMatched)
      setFlipped([])
      if (nextMatched.length >= deck.length) {
        setMood('win')
        playSfx('fanfare', settings)
      } else {
        setMood('happy')
        playSfx('correct', settings)
      }
    } else {
      setMood('oops')
      playSfx('wrong', settings)
      lockTimer.current = setTimeout(() => {
        setFlipped([])
        setMood('idle')
      }, 850)
    }
  }

  const moodMessage = mood === 'win'
    ? COPY['memory.mood.win']
    : mood === 'happy'
      ? COPY['memory.mood.happy']
      : mood === 'oops'
        ? COPY['memory.mood.oops']
        : COPY['memory.mood.idle']

  return (
    <section className="mini-room memory-room" aria-label={COPY['memory.title']}>
      <header className="mini-room-header">
        <div>
          <h3>{COPY['memory.title']}</h3>
          <p>{COPY['memory.subtitle']}</p>
        </div>
        <div className="memory-mode-switch">
          <button
            type="button"
            className={`mini-tab-pill${mode === 'english' ? ' is-active' : ''}`}
            onClick={() => resetGame('english')}
          >
            {COPY['memory.mode.english']}
          </button>
          <button
            type="button"
            className={`mini-tab-pill${mode === 'color' ? ' is-active' : ''}`}
            onClick={() => resetGame('color')}
          >
            {COPY['memory.mode.color']}
          </button>
        </div>
      </header>

      <div className="memory-mascot-bar">
        <MoodMascot mood={mood} />
        <p className="memory-mascot-speech" role="status" aria-live="polite">{moodMessage}</p>
        <div className="mini-score-pills">
          <span className="mini-pill">{COPY['memory.pairs']}: <strong>{matchedPairs}/{totalPairs}</strong></span>
          <span className="mini-pill">{COPY['memory.moves']}: <strong>{moves}</strong></span>
        </div>
      </div>

      <div className="memory-grid">
        {deck.map((card) => {
          const isOpen = flipped.includes(card.id) || matched.includes(card.id)
          const isMatched = matched.includes(card.id)
          const info = veggieById(card.veggie)
          return (
            <button
              key={card.id}
              type="button"
              className={`memory-card${isOpen ? ' is-open' : ''}${isMatched ? ' is-matched' : ''}`}
              aria-label={isOpen ? COPY[info.nameViKey] : COPY['memory.cardBack']}
              aria-pressed={isOpen}
              onClick={() => flipCard(card)}
            >
              {isOpen ? (
                <span className="memory-card-face">
                  {card.kind === 'veggie' && (
                    <>
                      <VeggieArt veggie={card.veggie} className="memory-veggie-art" />
                      <span className="memory-card-caption">{COPY[info.nameViKey]}</span>
                    </>
                  )}
                  {card.kind === 'english' && (
                    <span className="memory-word-face" style={{ '--card-accent': info.accent } as CSSProperties}>
                      <strong>{COPY[info.nameEnKey]}</strong>
                    </span>
                  )}
                  {card.kind === 'color' && (
                    <span className="memory-color-face">
                      <span className="memory-swatch" style={{ background: info.swatch }} aria-hidden="true" />
                      <strong>{COPY[info.colorNameKey]}</strong>
                    </span>
                  )}
                </span>
              ) : (
                <span className="memory-card-back" aria-hidden="true">★</span>
              )}
            </button>
          )
        })}
      </div>

      {won && (
        <div className="mini-room-footer">
          <Button onClick={() => resetGame(mode)}>{COPY['school.replay']}</Button>
        </div>
      )}
    </section>
  )
}
