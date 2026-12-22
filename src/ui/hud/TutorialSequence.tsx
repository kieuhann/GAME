import { useEffect, useRef, useState } from 'react'
import { COPY, type CopyKey } from '../../game/data/copy.vi'
import { useSession } from '../../game/session'
import { isWorldEnter } from '../../lib/worldEnter'
import { Button } from '../common/Button'
import { NotebookIcon, type NotebookIconName } from '../common/NotebookIcon'
import { HandPointerIcon } from '../zones/school/VeggieArt'
import { GuideBubble } from './GuideBubble'

export const TUTORIAL_LINES = [
  'guide.welcome',
  'guide.move',
  'guide.interact',
  'guide.objective',
] as const satisfies readonly CopyKey[]

const STEP_ICONS: readonly NotebookIconName[] = ['crayon', 'compass', 'star', 'book']

/**
 * Visual spotlight onboarding: softly dims the world and highlights the next
 * interactive button with a gentle glow and pointing hand icon instead of
 * walls of text.
 */
export function TutorialSequence({ onComplete, zoneClaimsEnter }: {
  onComplete: () => void
  zoneClaimsEnter?: () => boolean
}) {
  const [step, setStep] = useState(0)
  const next = useRef<HTMLButtonElement>(null)
  const last = step === TUTORIAL_LINES.length - 1

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isWorldEnter(event)) return
      const { panel, frameloop } = useSession.getState()
      if (panel !== null || frameloop === 'never' || zoneClaimsEnter?.()) return
      event.preventDefault()
      next.current?.click()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [zoneClaimsEnter])

  const stepIcon = STEP_ICONS[step] ?? 'crayon'

  return (
    <>
      <div className="tutorial-spotlight-dim" aria-hidden="true" />
      <div className="tutorial-stack tutorial-visual-coach">
        <GuideBubble line={TUTORIAL_LINES[step] ?? TUTORIAL_LINES[0]}>
          <span className="tutorial-step-badge" aria-hidden="true">
            <NotebookIcon name={stepIcon} />
          </span>
          <span className="tutorial-pulse-wrap">
            <Button
              ref={next}
              variant="accent"
              className="tutorial-pulse-btn"
              onClick={() => last ? onComplete() : setStep(step + 1)}
            >
              {COPY[last ? 'tutorial.done' : 'tutorial.next']}
            </Button>
            <HandPointerIcon className="tutorial-hand-pointer" />
          </span>
        </GuideBubble>
      </div>
    </>
  )
}
