import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { VEGGIES, type VeggieId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { setBgmDucked } from '../../../lib/bgm'
import { AvatarBadge } from '../../common/AvatarBadge'
import { VeggieArt } from './VeggieArt'

const DANCE_VEGGIES: readonly VeggieId[] = ['turmeric', 'beetroot', 'carrot', 'spinach', 'cacao']
const BEAT_MS = 720
const TOTAL_STEPS = 10

/**
 * Icon-only Color Rhythm Dance Classroom ("Lớp Nhảy Nhịp Điệu theo màu"):
 * Tap the glowing natural-color pad in time with the warm drum beat so your
 * avatar dances and collects stars — zero walls of text!
 */
export function ColorRhythmClass() {
  const settings = useGame((store) => store.state.settings)
  const preset = useGame((store) => store.state.player.preset)
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(0)
  const [targetIdx, setTargetIdx] = useState(0)
  const [stars, setStars] = useState(0)
  const [danceHop, setDanceHop] = useState(false)
  const [hitStep, setHitStep] = useState(-1)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const targetVeggie = DANCE_VEGGIES[targetIdx % DANCE_VEGGIES.length]!
  const targetInfo = VEGGIES.find((v) => v.id === targetVeggie)!

  useEffect(() => () => {
    if (timerRef.current !== null) clearTimeout(timerRef.current)
    setBgmDucked(false)
  }, [])

  useEffect(() => {
    if (!playing) {
      setBgmDucked(false)
      return
    }
    setBgmDucked(true)
    playSfx('beat', settings)
    timerRef.current = setTimeout(() => {
      if (step + 1 >= TOTAL_STEPS) {
        setPlaying(false)
        playSfx('fanfare', settings)
      } else {
        setStep((s) => s + 1)
        setTargetIdx((prev) => (prev + 1 + ((step + 1) % 2)) % DANCE_VEGGIES.length)
      }
    }, BEAT_MS)
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current)
    }
  }, [playing, step, settings])

  function togglePlay() {
    if (playing) {
      setPlaying(false)
      return
    }
    setStep(0)
    setTargetIdx(0)
    setStars(0)
    setHitStep(-1)
    setPlaying(true)
  }

  function tapPad(id: VeggieId) {
    if (!playing || hitStep === step) return
    setHitStep(step)
    if (id === targetVeggie) {
      playSfx('ting', settings)
      setStars((s) => s + 1)
      setDanceHop(true)
      window.setTimeout(() => setDanceHop(false), 260)
    } else {
      playSfx('wrong', settings)
    }
  }

  return (
    <section className="mini-room rhythm-class" aria-label={COPY['school.class.rhythm']}>
      <div className="rhythm-stage">
        <div className="rhythm-top-bar">
          <span className="rhythm-star-counter">★ {stars}</span>
          <button
            type="button"
            className="rhythm-play-btn"
            aria-label={COPY[playing ? 'music.stop' : 'music.start']}
            onClick={togglePlay}
          >
            {playing ? '❚❚' : '▶'}
          </button>
        </div>

        <div className="rhythm-dancer-floor" style={{ '--floor-glow': targetInfo.accent } as CSSProperties}>
          <div className={`rhythm-dancer${danceHop ? ' is-hop' : ''}`}>
            <AvatarBadge preset={preset} />
          </div>
          {playing && (
            <span className="rhythm-target-bubble" style={{ background: targetInfo.swatch }} aria-hidden="true">
              <VeggieArt veggie={targetVeggie} className="rhythm-bubble-art" smiling={false} />
            </span>
          )}
        </div>

        <div className="rhythm-color-pads">
          {DANCE_VEGGIES.map((id) => {
            const info = VEGGIES.find((v) => v.id === id)!
            const glowing = playing && id === targetVeggie
            return (
              <button
                key={id}
                type="button"
                className={`rhythm-pad${glowing ? ' is-glow' : ''}`}
                style={{ '--pad-swatch': info.swatch, '--pad-accent': info.accent } as CSSProperties}
                aria-label={COPY[info.nameViKey]}
                disabled={!playing}
                onClick={() => tapPad(id)}
              >
                <VeggieArt veggie={id} className="rhythm-pad-art" smiling={false} />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
