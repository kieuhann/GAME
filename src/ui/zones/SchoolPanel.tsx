import { useEffect, useRef, useState } from 'react'
import { COPY } from '../../game/data/copy.vi'
import { LESSONS } from '../../game/data/lessons'
import { VEGGIES, type HallwayClassId, type VeggieId } from '../../game/data/schoolRooms'
import { answer, currentLessonIndex, type AnswerFeedback } from '../../game/lessons'
import { practiceHeader } from '../../game/practice'
import { applyActiveEvent, useActiveSave, useSession } from '../../game/session'
import { useGame } from '../../game/store'
import { playSfx } from '../../lib/audio'
import { speakText } from '../../lib/speech'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { Button } from '../common/Button'
import { NotebookIcon } from '../common/NotebookIcon'
import { PanelShell } from '../common/PanelShell'
import { StarBurst } from '../common/StarBurst'
import { ColorMatch } from './school/ColorMatch'
import { ColorRhythmClass } from './school/ColorRhythmClass'
import { LessonCard } from './school/LessonCard'
import { MemoryGameRoom } from './school/MemoryGameRoom'
import { PaintColorStudio } from './school/PaintColorClass'
import { SchoolHallway } from './school/SchoolHallway'
import { SilhouettePick } from './school/SilhouettePick'
import { VeggieArt } from './school/VeggieArt'

const AUDIO_ENGLISH_VEGGIES: readonly VeggieId[] = ['carrot', 'turmeric', 'beetroot', 'gac', 'cacao', 'spinach']

function classForStage(stage: number): HallwayClassId {
  if (stage === 0) return 'english'
  if (stage === 1) return 'paint'
  if (stage === 2) return 'puzzle'
  return 'paint'
}

/**
 * Play Together–style School Campus:
 * Walk down the sunlit hallway and enter 4 icon-signed classrooms:
 * 1. Paint & Color (Pha Màu & Tô Tranh)
 * 2. Puzzle & Memory Flip (Ghép Hình & Lật Thẻ)
 * 3. Color Rhythm Dance (Nhảy Nhịp Điệu theo màu)
 * 4. English Audio (duy nhất 1 lớp Học Tiếng Anh nghe âm thanh chọn rau củ/màu)
 */
export function SchoolPanel({ onClose, getReturnFocus }: {
  onClose: () => void
  getReturnFocus?: () => HTMLElement | null
}) {
  const save = useActiveSave()
  const mode = useSession((session) => session.mode)
  const header = practiceHeader({ mode })
  const settings = useGame((store) => store.state.settings)
  const reducedMotion = useReducedMotion(settings.reducedMotion)
  const initialIndex = currentLessonIndex(save.progress.lessonsDone)

  const [stage, setStage] = useState(initialIndex)
  const [finished, setFinished] = useState(initialIndex === -1)
  const [activeClass, setActiveClass] = useState<HallwayClassId>(() => classForStage(initialIndex))
  const [solved, setSolved] = useState(false)
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null)
  const [burst, setBurst] = useState(0)
  const [audioQuizIdx, setAudioQuizIdx] = useState(0)
  const [audioHit, setAudioHit] = useState<'idle' | 'ok' | 'no'>('idle')
  const status = useRef<HTMLDivElement>(null)

  const lesson = stage >= 0 ? LESSONS[stage] ?? null : null
  const done = lesson !== null && (solved || save.progress.lessonsDone.includes(lesson.id))
  const message = feedback === 'correct'
    ? COPY['school.feedback.correct']
    : feedback === 'retry'
      ? COPY['school.feedback.retry']
      : ''

  const completedClasses: HallwayClassId[] = []
  if (save.progress.lessonsDone.includes('name.carrot')) completedClasses.push('english')
  if (save.progress.lessonsDone.includes('color.match')) completedClasses.push('paint')
  if (save.progress.lessonsDone.includes('shape.carrot')) completedClasses.push('puzzle')

  const recommendedClass = finished ? null : classForStage(stage)
  const showingCoreStage = !finished && activeClass === classForStage(stage)

  useEffect(() => {
    if (showingCoreStage && feedback === 'correct') status.current?.focus()
  }, [showingCoreStage, feedback])

  useEffect(() => {
    if (finished) {
      status.current?.focus()
      return
    }
    if (showingCoreStage && stage >= 0) {
      const heading = document.querySelector<HTMLElement>('.lesson-stage-card h3')
      heading?.focus()
    }
  }, [showingCoreStage, stage, finished])

  function submit(lessonId: typeof LESSONS[number]['id'], choiceId: string) {
    const { feedback: result } = answer(save, lessonId, choiceId)
    setFeedback(result)
    playSfx(result === 'correct' ? 'correct' : 'wrong', settings)
    if (result === 'correct') {
      setSolved(true)
      setBurst((count) => count + 1)
    }
    applyActiveEvent({ type: 'LESSON_ANSWERED', lessonId, correct: result === 'correct' })
  }

  function advance() {
    if (stage + 1 >= LESSONS.length) {
      setFinished(true)
      return
    }
    const nextStage = stage + 1
    setStage(nextStage)
    setActiveClass(classForStage(nextStage))
    setSolved(false)
    setFeedback(null)
  }

  const audioTargetId = AUDIO_ENGLISH_VEGGIES[audioQuizIdx % AUDIO_ENGLISH_VEGGIES.length]!
  const audioTarget = VEGGIES.find((v) => v.id === audioTargetId)!

  function playEnglishTarget() {
    playSfx('click', settings)
    speakText(audioTarget.englishWord, 'en-US', settings, 0.9)
  }

  function pickAudioVeggie(id: VeggieId) {
    if (id === audioTargetId) {
      playSfx('ting', settings)
      setAudioHit('ok')
      setAudioQuizIdx((i) => i + 1)
    } else {
      playSfx('wrong', settings)
      setAudioHit('no')
    }
  }

  return (
    <PanelShell
      title={header || COPY['school.title']}
      className="school-card school-hub-card"
      icon="book"
      getReturnFocus={getReturnFocus}
      onEscape={onClose}
    >
      {/* Play Together walkable corridor with 4 icon-only classroom doors */}
      <SchoolHallway
        activeClass={activeClass}
        completedClasses={completedClasses}
        recommendedClass={recommendedClass}
        onSelectClass={setActiveClass}
      />

      <div className="school-body school-stage-body" data-feedback={feedback ?? 'idle'}>
        {/* Core quest celebration once all 3 core doors are cleared (keeps free exploration below) */}
        {finished && (
          <div className="school-complete" role="status" aria-live="polite" tabIndex={-1} ref={status}>
            <NotebookIcon name="check" />
            <h3>{COPY['school.complete.title']}</h3>
            <p>{COPY['school.complete.body']}</p>
            <StarBurst key={burst} />
          </div>
        )}

        {/* Active core lesson inside its matching Play Together classroom */}
        {showingCoreStage && (
          <>
            <div className="school-progress-row">
              <p className="lesson-progress">
                {COPY['school.progress.current']} {stage + 1}/{LESSONS.length}
              </p>
              <span className="school-progress-dots" aria-hidden="true">
                {LESSONS.map((item, index) => (
                  <span
                    key={item.id}
                    className={`school-progress-dot${index < stage || (index === stage && solved) ? ' done' : index === stage ? ' current' : ''}`}
                  />
                ))}
              </span>
            </div>
            {lesson?.kind === 'name' && (
              <LessonCard lesson={lesson} done={done} onAnswer={(choiceId) => submit(lesson.id, choiceId)} />
            )}
            {lesson?.kind === 'color' && (
              <ColorMatch
                lesson={lesson}
                done={done}
                onAnswer={(choiceId) => submit(lesson.id, choiceId)}
                reducedMotion={reducedMotion}
              />
            )}
            {lesson?.kind === 'silhouette' && (
              <SilhouettePick lesson={lesson} done={done} onAnswer={(choiceId) => submit(lesson.id, choiceId)} />
            )}
          </>
        )}

        {/* Classroom 1: Paint & Color (Pha Màu & Tô Tranh) */}
        {activeClass === 'paint' && <PaintColorStudio />}

        {/* Classroom 2: Puzzle & Memory Flip (Ghép Hình & Lật Thẻ) */}
        {activeClass === 'puzzle' && <MemoryGameRoom />}

        {/* Classroom 3: Color Rhythm Dance (Nhảy Nhịp Điệu theo màu) */}
        {activeClass === 'rhythm' && <ColorRhythmClass />}

        {/* Classroom 4: The ONLY English Audio Class (nghe âm thanh chọn màu/rau củ) */}
        {activeClass === 'english' && (
          <div className="english-audio-box" aria-label={COPY['school.class.english']}>
            <div className="english-audio-bar">
              <button
                type="button"
                className="english-speaker-btn"
                aria-label={COPY['school.english.play']}
                onClick={playEnglishTarget}
              >
                <NotebookIcon name="speaker" />
              </button>
              <span className="english-audio-indicator" data-hit={audioHit} aria-hidden="true">
                {audioHit === 'ok' ? '★' : audioHit === 'no' ? '↺' : '♫'}
              </span>
            </div>
            <div className="english-icon-grid">
              {AUDIO_ENGLISH_VEGGIES.map((id) => {
                const info = VEGGIES.find((v) => v.id === id)!
                return (
                  <button
                    key={id}
                    type="button"
                    className="english-icon-card"
                    aria-label={COPY[info.nameViKey]}
                    onClick={() => pickAudioVeggie(id)}
                  >
                    <VeggieArt veggie={id} className="english-icon-art" />
                    <span className="paint-swatch-dot" style={{ background: info.swatch }} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <footer className="school-footer">
          {showingCoreStage && (
            <div className="lesson-feedback" role="status" aria-live="polite" tabIndex={-1} ref={status}>
              {message && (
                <>
                  <NotebookIcon name={feedback === 'correct' ? 'check' : 'arrow'} />
                  {' '}{message}
                  {feedback === 'correct' && <StarBurst key={burst} />}
                </>
              )}
            </div>
          )}
          {showingCoreStage && solved && (
            <Button className="school-next" onClick={advance}>
              {stage + 1 >= LESSONS.length ? COPY['school.finish'] : COPY['school.next']}
              <NotebookIcon name="arrow" />
            </Button>
          )}
          <Button className="school-close" variant="plain" onClick={onClose}>
            {mode === 'practice' ? COPY['practice.exit'] : COPY['panel.close']}
          </Button>
        </footer>
      </div>
    </PanelShell>
  )
}
