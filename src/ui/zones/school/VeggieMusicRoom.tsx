import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { VEGGIE_MUSIC_PROMPTS, veggieById, type VeggieId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { setBgmDucked } from '../../../lib/bgm'
import { speakText, stopSpeech } from '../../../lib/speech'
import { Button } from '../../common/Button'
import { NotebookIcon } from '../../common/NotebookIcon'
import { VeggieArt } from './VeggieArt'

const BEAT_MS = 650
const ROUND_BEATS = 4
const TOTAL_ROUNDS = 8

export function VeggieMusicRoom() {
  const settings = useGame((store) => store.state.settings)
  const [running, setRunning] = useState(false)
  const [beat, setBeat] = useState(0)
  const [round, setRound] = useState(0)
  const [promptIndex, setPromptIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [answeredRound, setAnsweredRound] = useState(false)
  const [feedback, setFeedback] = useState<'hit' | 'miss' | null>(null)
  const [finished, setFinished] = useState(false)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentPrompt = VEGGIE_MUSIC_PROMPTS[promptIndex % VEGGIE_MUSIC_PROMPTS.length]!

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current)
    stopSpeech()
    setBgmDucked(false)
  }, [])

  useEffect(() => {
    if (!running) {
      setBgmDucked(false)
      return
    }
    setBgmDucked(true)
    const prompt = VEGGIE_MUSIC_PROMPTS[promptIndex % VEGGIE_MUSIC_PROMPTS.length]!
    if (beat === 0) {
      speakText(prompt.speechText, 'en-US', settings, 0.92)
    }
    playSfx('beat', settings)

    timerRef.current = setTimeout(() => {
      if (beat + 1 < ROUND_BEATS) {
        setBeat((b) => b + 1)
      } else if (round + 1 >= TOTAL_ROUNDS) {
        setRunning(false)
        setFinished(true)
        playSfx('fanfare', settings)
      } else {
        const nextRound = round + 1
        setRound(nextRound)
        setPromptIndex((prev) => (prev + 1) % VEGGIE_MUSIC_PROMPTS.length)
        setBeat(0)
        setAnsweredRound(false)
        setFeedback(null)
      }
    }, BEAT_MS)

    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current)
    }
  }, [running, beat, round, promptIndex, settings])

  function startMusic() {
    setRound(0)
    setBeat(0)
    setPromptIndex(0)
    setScore(0)
    setCombo(0)
    setAnsweredRound(false)
    setFeedback(null)
    setFinished(false)
    setRunning(true)
  }

  function stopMusic() {
    setRunning(false)
    stopSpeech()
  }

  function tapVeggie(veggie: VeggieId) {
    if (!running || answeredRound) return
    setAnsweredRound(true)
    if (veggie === currentPrompt.veggie) {
      playSfx('ting', settings)
      setScore((s) => s + 10 + combo * 5)
      setCombo((c) => c + 1)
      setFeedback('hit')
    } else {
      playSfx('wrong', settings)
      setCombo(0)
      setFeedback('miss')
    }
  }

  return (
    <section className="mini-room music-room" aria-label={COPY['music.title']}>
      <header className="mini-room-header">
        <div>
          <h3>{COPY['music.title']}</h3>
          <p>{COPY['music.subtitle']}</p>
        </div>
        <div className="mini-score-pills">
          <span className="mini-pill">{COPY['school.score']}: <strong>{score}</strong></span>
          <span className="mini-pill">{COPY['school.combo']}: <strong>{combo}</strong></span>
        </div>
      </header>

      <div className="music-stage" data-playing={running}>
        <div className="music-beat-bar" aria-label={COPY['music.beatLabel']}>
          {[0, 1, 2, 3].map((step) => (
            <span
              key={step}
              className={`music-beat-dot${running && beat === step ? ' is-pulse' : ''}`}
              aria-hidden="true"
            >
              ♪
            </span>
          ))}
        </div>

        <div className="music-lyric-banner" role="status" aria-live="polite">
          {finished ? (
            <strong>{COPY['music.complete']}</strong>
          ) : running ? (
            <>
              <span className="music-note-badge" aria-hidden="true">♫</span>
              <strong>{COPY[currentPrompt.lyricKey]}</strong>
            </>
          ) : (
            <span>{COPY['music.hint']}</span>
          )}
        </div>

        <div className="music-pads">
          {VEGGIE_MUSIC_PROMPTS.map((item) => {
            const info = veggieById(item.veggie)
            const isTarget = running && currentPrompt.veggie === item.veggie
            return (
              <button
                key={item.id}
                type="button"
                className={`music-pad${isTarget ? ' is-glow' : ''}`}
                style={{ '--pad-swatch': info.swatch, '--pad-accent': info.accent } as CSSProperties}
                disabled={!running}
                onClick={() => tapVeggie(item.veggie)}
              >
                <VeggieArt veggie={item.veggie} className="music-pad-art" />
                <span className="music-pad-vi">{COPY[info.nameViKey]}</span>
                <span className="music-pad-en">{COPY[info.nameEnKey]}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mini-room-footer">
        <span className="mini-feedback" role="status" aria-live="polite">
          {feedback === 'hit' ? COPY['music.hit'] : feedback === 'miss' ? COPY['music.miss'] : ''}
        </span>
        {running ? (
          <Button variant="plain" onClick={stopMusic}>{COPY['music.stop']}</Button>
        ) : (
          <Button onClick={startMusic}>
            <NotebookIcon name="speaker" /> {finished ? COPY['school.replay'] : COPY['music.start']}
          </Button>
        )}
      </div>
    </section>
  )
}
