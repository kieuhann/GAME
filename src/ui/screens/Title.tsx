import { COPY, type CopyKey } from '../../game/data/copy.vi'
import { Button } from '../common/Button'
import { NotebookIcon, type NotebookIconName } from '../common/NotebookIcon'
import { TitleIllustration } from './TitleIllustration'

interface Props {
  hasProfile: boolean
  onPlay: () => void
  onNewGame: () => void
}

const JOURNEY_STEPS: readonly { key: CopyKey; icon: NotebookIconName; tone: string }[] = [
  { key: 'intro.step.school', icon: 'book', tone: 'school' },
  { key: 'intro.step.garden', icon: 'seed', tone: 'garden' },
  { key: 'intro.step.factory', icon: 'gear', tone: 'factory' },
  { key: 'intro.step.studio', icon: 'crayon', tone: 'studio' },
  { key: 'intro.step.gallery', icon: 'star', tone: 'gallery' },
]

export function Title({ hasProfile, onPlay, onNewGame }: Props) {
  const [name, world] = COPY['title.name'].split(' ')

  return (
    <main className="title-screen" aria-labelledby="title-heading">
      <div className="title-page">
        <NotebookIcon name="crayon" className="title-wax-mark" />
        <h1 id="title-heading"><span>{name}</span>{' '}<span>{world}</span></h1>
        <p>{COPY['title.subtitle']}</p>
        <div className="title-actions">
          <Button autoFocus className="menu-arrow-action" onClick={onPlay}>
            <NotebookIcon name="arrow" />
            {hasProfile ? COPY['title.continue'] : COPY['title.start']}
          </Button>
          {hasProfile && (
            <Button variant="plain" onClick={onNewGame}>{COPY['title.newGame']}</Button>
          )}
        </div>
        <section className="title-journey" aria-label={COPY['intro.journeyLabel']}>
          <strong className="title-journey-head">{COPY['intro.journeyLabel']}</strong>
          <ol className="title-journey-list">
            {JOURNEY_STEPS.map(({ key, icon, tone }) => (
              <li key={key} className="title-journey-pill" data-tone={tone}>
                <NotebookIcon name={icon} />
                <span>{COPY[key]}</span>
              </li>
            ))}
          </ol>
        </section>
        <div className="title-stamps" aria-hidden="true">
          <NotebookIcon name="seed" />
          <NotebookIcon name="carrot" />
          <NotebookIcon name="crayon" />
        </div>
      </div>
      <TitleIllustration />
    </main>
  )
}
