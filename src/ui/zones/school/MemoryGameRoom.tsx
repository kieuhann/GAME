import { useEffect, useRef, useState } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import {
  buildMemoryDeck,
  isMemoryMatch,
  veggieById,
  type MemoryCard,
} from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { MoodMascot, VeggieArt } from './VeggieArt'

type Mood = 'idle' | 'happy' | 'oops' | 'win'

/**
 * Icon-first Memory Flip Game inside the Puzzle & Memory classroom.
 * Matches realistic botanical veggies with their natural earth/pastel colors
 * (keeping English exclusively in the dedicated English classroom).
 */
export function MemoryGameRoom() {
  const settings = useGame((store) => store.state.settings)
  const [seed, setSeed] = useState(7)
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildMemoryDeck('color', 7))
  const [flipped, setFlipped] = useState<string[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [mood, setMood] = useState<Mood>('idle')
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const totalPairs = deck.length / 2
  const matchedPairs = matched.length / 2
  const won = matchedPairs >= totalPairs

  useEffect(() => () => {
    if (lockTimer.current !== null) clearTimeout(lockTimer.current)
  }, [])

  function resetGame(nextSeed = seed + 3) {
    if (lockTimer.current !== null) clearTimeout(lockTimer.current)
    setSeed(nextSeed)
    setDeck(buildMemoryDeck('color', nextSeed))
    setFlipped([])
    setMatched([])
    setMood('idle')
  }

  function flipCard(card: MemoryCard) {
    if (flipped.length >= 2 || flipped.includes(card.id) || matched.includes(card.id)) return
    playSfx('click', settings)
    const nextFlipped = [...flipped, card.id]
    setFlipped(nextFlipped)
    if (nextFlipped.length < 2) return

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
      }, 780)
    }
  }

  return (
    <section className="mini-room memory-room" aria-label={COPY['memory.title']}>
      <div className="memory-mascot-bar">
        <MoodMascot mood={mood} />
        <span className="mini-pill">★ {matchedPairs}/{totalPairs}</span>
        <button
          type="button"
          className="paint-reset-icon"
          aria-label={COPY['school.replay']}
          title={COPY['school.replay']}
          onClick={() => resetGame()}
        >
          ↺
        </button>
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
                  {card.kind === 'veggie' ? (
                    <VeggieArt veggie={card.veggie} className="memory-veggie-art" />
                  ) : (
                    <span className="memory-swatch" style={{ background: info.swatch }} aria-hidden="true" />
                  )}
                </span>
              ) : (
                <span className="memory-card-back" aria-hidden="true">✦</span>
              )}
            </button>
          )
        })}
      </div>

      {won && (
        <div className="mini-room-footer">
          <span className="mini-feedback" aria-hidden="true">★★★</span>
        </div>
      )}
    </section>
  )
}
