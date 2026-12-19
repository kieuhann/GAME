import { useEffect, useState } from 'react'
import { COPY, type CopyKey } from '../../../game/data/copy.vi'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { setBgmDucked } from '../../../lib/bgm'
import { speakText, stopSpeech } from '../../../lib/speech'
import { Button } from '../../common/Button'
import { NotebookIcon } from '../../common/NotebookIcon'
import { VeggieArt } from './VeggieArt'

type SceneIndex = 0 | 1 | 2 | 3

const BUG_POSITIONS = [
  { id: 'bug-1', left: '16%', top: '24%' },
  { id: 'bug-2', left: '52%', top: '54%' },
  { id: 'bug-3', left: '74%', top: '20%' },
] as const

const SCENE_STORY_KEYS: Record<SceneIndex, { title: CopyKey; story: CopyKey }> = {
  0: { title: 'rescue.scene1.title', story: 'rescue.scene1.story' },
  1: { title: 'rescue.scene2.title', story: 'rescue.scene2.story' },
  2: { title: 'rescue.scene3.title', story: 'rescue.scene3.story' },
  3: { title: 'rescue.scene4.title', story: 'rescue.scene4.story' },
}

export function RescueStoryRoom() {
  const settings = useGame((store) => store.state.settings)
  const [scene, setScene] = useState<SceneIndex>(0)
  const [bugsCleared, setBugsCleared] = useState<string[]>([])
  const [sceneSolved, setSceneSolved] = useState(false)
  const [feedbackKey, setFeedbackKey] = useState<CopyKey | null>(null)

  const currentCopy = SCENE_STORY_KEYS[scene]

  useEffect(() => () => {
    stopSpeech()
    setBgmDucked(false)
  }, [])

  function readScene(targetScene: SceneIndex = scene) {
    const entry = SCENE_STORY_KEYS[targetScene]
    setBgmDucked(true)
    speakText(`${COPY[entry.title]}. ${COPY[entry.story]}`, 'vi-VN', settings)
  }

  function pickOption(correct: boolean) {
    if (correct) {
      playSfx('correct', settings)
      setSceneSolved(true)
      setFeedbackKey('school.feedback.correct')
    } else {
      playSfx('wrong', settings)
      setFeedbackKey('rescue.tryAgain')
    }
  }

  function tapBug(id: string) {
    if (bugsCleared.includes(id)) return
    const next = [...bugsCleared, id]
    setBugsCleared(next)
    playSfx('pop', settings)
    if (next.length >= BUG_POSITIONS.length) {
      playSfx('fanfare', settings)
      setSceneSolved(true)
      setFeedbackKey('rescue.scene2.cleared')
    }
  }

  function goNext() {
    stopSpeech()
    const next = Math.min(3, scene + 1) as SceneIndex
    setScene(next)
    setSceneSolved(false)
    setFeedbackKey(null)
    if (next === 3) playSfx('fanfare', settings)
  }

  function replay() {
    stopSpeech()
    setScene(0)
    setBugsCleared([])
    setSceneSolved(false)
    setFeedbackKey(null)
  }

  return (
    <section className="mini-room rescue-room" aria-label={COPY['rescue.title']}>
      <header className="mini-room-header">
        <div>
          <h3>{COPY['rescue.title']}</h3>
          <p>{COPY['rescue.subtitle']}</p>
        </div>
        <Button variant="plain" className="mini-speak-btn" onClick={() => readScene()}>
          <NotebookIcon name="speaker" /> {COPY['rescue.readAloud']}
        </Button>
      </header>

      <div className="rescue-stage" data-scene={scene}>
        <div className="rescue-story-box">
          <strong>{COPY[currentCopy.title]}</strong>
          <p>{COPY[currentCopy.story]}</p>
        </div>

        {scene === 0 && (
          <div className="rescue-scene-body">
            <div className="rescue-actors">
              <VeggieArt veggie="turmeric" className="rescue-hero-art" />
            </div>
            <p className="rescue-prompt">{COPY['rescue.scene1.prompt']}</p>
            <div className="rescue-choices">
              <button type="button" className="rescue-choice" data-swatch="yellow" disabled={sceneSolved} onClick={() => pickOption(true)}>
                <span className="choice-dot" style={{ background: '#F6B81A' }} aria-hidden="true" />
                {COPY['rescue.scene1.opt1']}
              </button>
              <button type="button" className="rescue-choice" disabled={sceneSolved} onClick={() => pickOption(false)}>
                <span className="choice-dot" style={{ background: '#4FB3E8' }} aria-hidden="true" />
                {COPY['rescue.scene1.opt2']}
              </button>
              <button type="button" className="rescue-choice" disabled={sceneSolved} onClick={() => pickOption(false)}>
                <span className="choice-dot" style={{ background: '#8B56C9' }} aria-hidden="true" />
                {COPY['rescue.scene1.opt3']}
              </button>
            </div>
          </div>
        )}

        {scene === 1 && (
          <div className="rescue-scene-body">
            <div className="rescue-bug-field">
              <VeggieArt veggie="beetroot" className="rescue-hero-art rescue-beet-center" />
              {BUG_POSITIONS.map((bug) => {
                const gone = bugsCleared.includes(bug.id)
                return (
                  <button
                    key={bug.id}
                    type="button"
                    className={`rescue-bug-btn${gone ? ' is-gone' : ''}`}
                    style={{ left: bug.left, top: bug.top }}
                    disabled={gone}
                    aria-label={COPY['rescue.scene2.bugLabel']}
                    onClick={() => tapBug(bug.id)}
                  >
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <ellipse cx="24" cy="27" rx="14" ry="11" fill="#6E44A3" stroke="#263b2d" strokeWidth="2.5" />
                      <circle cx="19" cy="24" r="2.2" fill="#FFF8E7" />
                      <circle cx="29" cy="24" r="2.2" fill="#FFF8E7" />
                      <path d="M16 17 L12 10 M32 17 L36 10" stroke="#263b2d" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                  </button>
                )
              })}
            </div>
            <p className="rescue-counter">
              {COPY['rescue.scene2.bugsLeft']}: <strong>{BUG_POSITIONS.length - bugsCleared.length}</strong>
            </p>
          </div>
        )}

        {scene === 2 && (
          <div className="rescue-scene-body">
            <div className="rescue-actors">
              <VeggieArt veggie="gac" className="rescue-hero-art" />
            </div>
            <p className="rescue-prompt">{COPY['rescue.scene3.prompt']}</p>
            <div className="rescue-choices">
              <button type="button" className="rescue-choice" disabled={sceneSolved} onClick={() => pickOption(true)}>
                <span className="choice-dot" style={{ background: '#E6462E' }} aria-hidden="true" />
                {COPY['rescue.scene3.opt1']}
              </button>
              <button type="button" className="rescue-choice" disabled={sceneSolved} onClick={() => pickOption(false)}>
                <span className="choice-dot" style={{ background: '#9BA3A8' }} aria-hidden="true" />
                {COPY['rescue.scene3.opt2']}
              </button>
              <button type="button" className="rescue-choice" disabled={sceneSolved} onClick={() => pickOption(false)}>
                <span className="choice-dot" style={{ background: '#26437A' }} aria-hidden="true" />
                {COPY['rescue.scene3.opt3']}
              </button>
            </div>
          </div>
        )}

        {scene === 3 && (
          <div className="rescue-scene-body rescue-finale">
            <div className="rescue-party-row">
              <VeggieArt veggie="turmeric" className="rescue-party-art" />
              <VeggieArt veggie="beetroot" className="rescue-party-art" />
              <VeggieArt veggie="gac" className="rescue-party-art" />
            </div>
            <Button onClick={replay}>{COPY['school.replay']}</Button>
          </div>
        )}
      </div>

      <div className="mini-room-footer">
        <span className="mini-feedback" role="status" aria-live="polite">
          {feedbackKey ? COPY[feedbackKey] : ''}
        </span>
        {sceneSolved && scene < 3 && (
          <Button onClick={goNext}>
            {COPY['rescue.nextScene']} <NotebookIcon name="arrow" />
          </Button>
        )}
      </div>
    </section>
  )
}
