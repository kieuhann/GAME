import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { COPY, type CopyKey } from '../../game/data/copy.vi'
import { LESSONS } from '../../game/data/lessons'
import { SCHOOL_ROOMS, VEGGIES, type SchoolRoomId } from '../../game/data/schoolRooms'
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
import { HiddenObjectRoom } from './school/HiddenObjectRoom'
import { LessonCard } from './school/LessonCard'
import { MemoryGameRoom } from './school/MemoryGameRoom'
import { RescueStoryRoom } from './school/RescueStoryRoom'
import { SilhouettePick } from './school/SilhouettePick'
import { SpeedRaceRoom } from './school/SpeedRaceRoom'
import { VeggieArt } from './school/VeggieArt'
import { VeggieMusicRoom } from './school/VeggieMusicRoom'

const CORE_SUBROOM_KEYS: readonly CopyKey[] = [
  'school.room.english',
  'school.room.color',
  'school.room.shape',
]

/**
 * Multi-room School Hub:
 * - Core quest room preserves the 3 approved lessons (English, Colors, Shapes)
 *   that award `item.seeds`, `badge.scholar` and unlock the Garden.
 * - Five interactive mini-game classrooms let kids explore storytelling,
 *   rhythm music, speed quiz racing, hidden-object detection and memory matching.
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
  const [room, setRoom] = useState<SchoolRoomId>('core')
  const [stage, setStage] = useState(initialIndex)
  const [finished, setFinished] = useState(initialIndex === -1)
  const [solved, setSolved] = useState(false)
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null)
  const [burst, setBurst] = useState(0)
  const status = useRef<HTMLDivElement>(null)
  const lesson = stage >= 0 ? LESSONS[stage] ?? null : null
  const done = lesson !== null && (solved || save.progress.lessonsDone.includes(lesson.id))
  const message = feedback === 'correct'
    ? COPY['school.feedback.correct']
    : feedback === 'retry'
      ? COPY['school.feedback.retry']
      : ''

  useEffect(() => {
    if (room === 'core' && feedback === 'correct') status.current?.focus()
  }, [room, feedback])

  useEffect(() => {
    if (room !== 'core') return
    if (finished) {
      status.current?.focus()
      return
    }
    if (stage >= 0) {
      const heading = document.querySelector<HTMLElement>('.lesson-stage-card h3')
      heading?.focus()
    }
  }, [room, stage, finished])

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
    setStage(stage + 1)
    setSolved(false)
    setFeedback(null)
  }

  return (
    <PanelShell
      title={header || COPY['school.title']}
      className="school-card school-hub-card"
      icon="book"
      getReturnFocus={getReturnFocus}
      onEscape={onClose}
    >
      <nav className="school-room-bar" role="tablist" aria-label={COPY['school.rooms.label']}>
        {SCHOOL_ROOMS.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={room === entry.id}
            className={`school-room-tab${room === entry.id ? ' is-active' : ''}`}
            style={{ '--room-accent': entry.accent } as CSSProperties}
            onClick={() => {
              playSfx('click', settings)
              setRoom(entry.id)
            }}
          >
            <span>{COPY[entry.labelKey]}</span>
          </button>
        ))}
      </nav>

      {room === 'core' && (
        <div className="school-body school-stage-body" data-feedback={feedback ?? 'idle'}>
          {finished ? (
            <div className="school-complete" role="status" aria-live="polite" tabIndex={-1} ref={status}>
              <NotebookIcon name="check" />
              <h3>{COPY['school.complete.title']}</h3>
              <p>{COPY['school.complete.body']}</p>
              <StarBurst key={burst} />
            </div>
          ) : (
            <>
              <div className="school-subrooms" aria-hidden="true">
                {CORE_SUBROOM_KEYS.map((key, idx) => (
                  <span
                    key={key}
                    className={`school-subroom-pill${idx < stage || (idx === stage && solved) ? ' is-done' : idx === stage ? ' is-current' : ''}`}
                  >
                    {idx + 1}. {COPY[key]}
                  </span>
                ))}
              </div>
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

              {/* Bonus English & Color discovery strip matching the current core room */}
              {lesson?.kind === 'name' && (
                <div className="school-vocab-strip">
                  <p className="school-vocab-title">{COPY['school.core.englishExtra']}</p>
                  <div className="school-vocab-grid">
                    {VEGGIES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="school-vocab-chip"
                        style={{ '--chip-accent': item.accent } as CSSProperties}
                        title={COPY['school.soundHint']}
                        onClick={() => {
                          playSfx('pop', settings)
                          speakText(item.englishWord, 'en-US', settings)
                        }}
                      >
                        <VeggieArt veggie={item.id} className="school-vocab-art" />
                        <span>
                          <strong>{COPY[item.nameEnKey]}</strong>
                          <small>{COPY[item.nameViKey]}</small>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {lesson?.kind === 'color' && (
                <div className="school-vocab-strip">
                  <p className="school-vocab-title">{COPY['school.core.colorExtra']}</p>
                  <div className="school-vocab-grid">
                    {VEGGIES.map((item) => (
                      <span
                        key={item.id}
                        className="school-color-fact"
                        style={{ '--chip-accent': item.accent } as CSSProperties}
                      >
                        <span className="choice-dot" style={{ background: item.swatch }} aria-hidden="true" />
                        <span>
                          <strong>{COPY[item.nameViKey]}</strong>
                          <small>{COPY[item.colorNameKey]}</small>
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <footer className="school-footer">
                <div className="lesson-feedback" role="status" aria-live="polite" tabIndex={-1} ref={status}>
                  {message && (
                    <>
                      <NotebookIcon name={feedback === 'correct' ? 'check' : 'arrow'} />
                      {' '}{message}
                      {feedback === 'correct' && <StarBurst key={burst} />}
                    </>
                  )}
                </div>
                {solved && (
                  <Button className="school-next" onClick={advance}>
                    {stage + 1 >= LESSONS.length ? COPY['school.finish'] : COPY['school.next']}
                    <NotebookIcon name="arrow" />
                  </Button>
                )}
                <Button className="school-close" variant="plain" onClick={onClose}>
                  {mode === 'practice' ? COPY['practice.exit'] : COPY['panel.close']}
                </Button>
              </footer>
            </>
          )}
          {finished && (
            <footer className="school-footer">
              <Button className="school-close" variant="plain" onClick={onClose}>
                {mode === 'practice' ? COPY['practice.exit'] : COPY['panel.close']}
              </Button>
            </footer>
          )}
        </div>
      )}

      {room === 'rescue' && <RescueStoryRoom />}
      {room === 'music' && <VeggieMusicRoom />}
      {room === 'race' && <SpeedRaceRoom />}
      {room === 'detective' && <HiddenObjectRoom />}
      {room === 'memory' && <MemoryGameRoom />}

      {room !== 'core' && (
        <footer className="school-footer">
          <Button className="school-close" variant="plain" onClick={onClose}>
            {mode === 'practice' ? COPY['practice.exit'] : COPY['panel.close']}
          </Button>
        </footer>
      )}
    </PanelShell>
  )
}
