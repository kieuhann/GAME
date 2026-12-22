import { useState, type CSSProperties } from 'react'
import { COPY } from '../../../game/data/copy.vi'
import { PLAY_TOGETHER_CLASSES, type HallwayClassId } from '../../../game/data/schoolRooms'
import { useGame } from '../../../game/store'
import { playSfx } from '../../../lib/audio'
import { AvatarBadge } from '../../common/AvatarBadge'
import { HandPointerIcon } from './VeggieArt'

function DoorSignIcon({ id }: { id: HallwayClassId }) {
  return (
    <svg viewBox="0 0 48 48" className="hallway-sign-svg" aria-hidden="true">
      {id === 'paint' && (
        <g>
          {/* Painter palette + brush */}
          <path d="M24 8 C13 8 7 16 7 25 C7 34 14 40 23 40 C27 40 29 37 28 34 C27 31 30 29 33 30 C38 31 42 26 41 20 C39 12 32 8 24 8 Z" fill="#F2DEC0" stroke="#3A2F26" strokeWidth="2.4" />
          <circle cx="16" cy="20" r="3.4" fill="#DC7A3D" />
          <circle cx="24" cy="15" r="3.4" fill="#D9A434" />
          <circle cx="33" cy="19" r="3.4" fill="#A83856" />
          <circle cx="16" cy="29" r="3.4" fill="#5D9955" />
          <circle cx="24" cy="33" r="3" fill="#7B4E34" />
        </g>
      )}
      {id === 'puzzle' && (
        <g>
          {/* Interlocking puzzle piece + memory card */}
          <path d="M12 14 H21 C21 10 27 10 27 14 H35 V22 C39 22 39 28 35 28 V36 H12 V28 C16 28 16 22 12 22 Z" fill="#82B878" stroke="#3A2F26" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="23" cy="25" r="3.6" fill="#F8E9C2" stroke="#3A2F26" strokeWidth="1.8" />
        </g>
      )}
      {id === 'rhythm' && (
        <g>
          {/* Music notes + colorful dance tiles */}
          <path d="M20 27 V12 L34 9 V24" fill="none" stroke="#3A2F26" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="16.5" cy="27.5" rx="4.5" ry="3.4" fill="#C85C6F" stroke="#3A2F26" strokeWidth="2" />
          <ellipse cx="30.5" cy="24.5" rx="4.5" ry="3.4" fill="#D9A434" stroke="#3A2F26" strokeWidth="2" />
          <rect x="9" y="34" width="9" height="6" rx="2" fill="#D9A434" stroke="#3A2F26" strokeWidth="1.6" />
          <rect x="20" y="34" width="9" height="6" rx="2" fill="#C85C6F" stroke="#3A2F26" strokeWidth="1.6" />
          <rect x="31" y="34" width="9" height="6" rx="2" fill="#5D9955" stroke="#3A2F26" strokeWidth="1.6" />
        </g>
      )}
      {id === 'english' && (
        <g>
          {/* Speaker sound wave + speech bubble */}
          <path d="M9 19 H15 L23 12 V36 L15 29 H9 Z" fill="#5E9AC0" stroke="#3A2F26" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M28 18 C31.5 21 31.5 27 28 30 M33 14 C38.5 19.5 38.5 28.5 33 34" fill="none" stroke="#D87A4A" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      )}
    </svg>
  )
}

/**
 * Play Together–inspired walkable school hallway.
 * Your avatar walks along the sunny corridor and enters any of the 4
 * icon-signed classrooms: Paint & Color, Puzzle & Memory, Color Rhythm, English Audio.
 */
export function SchoolHallway({
  activeClass,
  completedClasses,
  recommendedClass,
  onSelectClass,
}: {
  activeClass: HallwayClassId
  completedClasses: readonly HallwayClassId[]
  recommendedClass: HallwayClassId | null
  onSelectClass: (id: HallwayClassId) => void
}) {
  const preset = useGame((store) => store.state.player.preset)
  const settings = useGame((store) => store.state.settings)
  const [walking, setWalking] = useState(false)

  const currentIndex = PLAY_TOGETHER_CLASSES.findIndex((c) => c.id === activeClass)
  const currentEntry = PLAY_TOGETHER_CLASSES[currentIndex] ?? PLAY_TOGETHER_CLASSES[0]!

  function walkTo(id: HallwayClassId) {
    if (id === activeClass) return
    playSfx('footstep', settings)
    setWalking(true)
    onSelectClass(id)
    window.setTimeout(() => {
      playSfx('door', settings)
      setWalking(false)
    }, 320)
  }

  function stepDirection(delta: -1 | 1) {
    const nextIdx = Math.max(0, Math.min(PLAY_TOGETHER_CLASSES.length - 1, currentIndex + delta))
    const target = PLAY_TOGETHER_CLASSES[nextIdx]
    if (target) walkTo(target.id)
  }

  return (
    <section className="school-hallway" aria-label={COPY['school.hallway.label']}>
      <div className="hallway-corridor">
        {/* Sunlit corridor wall + 4 icon-only classroom doors */}
        <div className="hallway-doors" role="tablist" aria-label={COPY['school.hallway.label']}>
          {PLAY_TOGETHER_CLASSES.map((room) => {
            const isOpen = activeClass === room.id
            const isDone = completedClasses.includes(room.id)
            const isSuggested = recommendedClass === room.id && !isOpen
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={isOpen}
                aria-label={COPY[room.labelKey]}
                title={COPY[room.labelKey]}
                className={`hallway-door${isOpen ? ' is-open' : ''}${isDone ? ' is-done' : ''}${isSuggested ? ' is-suggested' : ''}`}
                style={{ '--door-accent': room.accent } as CSSProperties}
                onClick={() => walkTo(room.id)}
              >
                <span className="hallway-signboard">
                  <DoorSignIcon id={room.id} />
                </span>
                <span className="hallway-door-frame" aria-hidden="true">
                  <span className="hallway-door-leaf">
                    <span className="hallway-door-knob" />
                  </span>
                </span>
                {isDone && <span className="hallway-done-dot" aria-hidden="true">✓</span>}
                {isSuggested && <HandPointerIcon className="hallway-suggest-hand" />}
              </button>
            )
          })}
        </div>

        {/* Wooden floor with walkable avatar */}
        <div className="hallway-floor">
          <button
            type="button"
            className="hallway-step-btn"
            aria-label={COPY['school.hallway.walkLeft']}
            disabled={currentIndex <= 0}
            onClick={() => stepDirection(-1)}
          >
            ◀
          </button>
          <div className="hallway-track">
            <div
              className={`hallway-walker${walking ? ' is-walking' : ''}`}
              style={{ left: `${currentEntry.doorX}%` }}
            >
              <AvatarBadge preset={preset} />
            </div>
          </div>
          <button
            type="button"
            className="hallway-step-btn"
            aria-label={COPY['school.hallway.walkRight']}
            disabled={currentIndex >= PLAY_TOGETHER_CLASSES.length - 1}
            onClick={() => stepDirection(1)}
          >
            ▶
          </button>
        </div>
      </div>
    </section>
  )
}
