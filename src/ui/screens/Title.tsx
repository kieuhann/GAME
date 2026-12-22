import { COPY, type CopyKey } from '../../game/data/copy.vi'
import { Button } from '../common/Button'
import { NotebookIcon, type NotebookIconName } from '../common/NotebookIcon'
import { TitleIllustration } from './TitleIllustration'

interface Props {
  hasProfile: boolean
  onPlay: () => void
  onNewGame: () => void
}

const DISCOVERY_CARDS: readonly {
  titleKey: CopyKey
  descKey: CopyKey
  icon: NotebookIconName
  tone: string
}[] = [
  { titleKey: 'home.card.school', descKey: 'home.card.schoolDesc', icon: 'book', tone: 'school' },
  { titleKey: 'home.card.garden', descKey: 'home.card.gardenDesc', icon: 'carrot', tone: 'garden' },
  { titleKey: 'home.card.factory', descKey: 'home.card.factoryDesc', icon: 'crayon', tone: 'factory' },
  { titleKey: 'home.card.eco', descKey: 'home.card.ecoDesc', icon: 'seed', tone: 'gallery' },
]

export function Title({ hasProfile, onPlay, onNewGame }: Props) {
  const [name, world] = COPY['title.name'].split(' ')

  return (
    <main className="title-screen" aria-labelledby="title-heading">
      <div className="title-page">
        <NotebookIcon name="crayon" className="title-wax-mark" />
        <h1 id="title-heading"><span>{name}</span>{' '}<span>{world}</span></h1>
        <p>{COPY['title.subtitle']}</p>
        <div className="title-hero-copy">
          <strong className="title-hero-tagline">{COPY['home.tagline']}</strong>
          <span className="title-hero-desc">{COPY['home.description']}</span>
        </div>
        <div className="title-actions">
          <Button autoFocus className="menu-arrow-action" onClick={onPlay}>
            <NotebookIcon name="arrow" />
            {hasProfile ? COPY['title.continue'] : COPY['title.start']}
          </Button>
          {hasProfile && (
            <Button variant="plain" onClick={onNewGame}>{COPY['title.newGame']}</Button>
          )}
        </div>
        <section className="title-discovery-grid" aria-label={COPY['intro.journeyLabel']}>
          {DISCOVERY_CARDS.map(({ titleKey, descKey, icon, tone }) => (
            <article key={titleKey} className="title-discovery-card" data-tone={tone}>
              <span className="title-discovery-icon" aria-hidden="true">
                <NotebookIcon name={icon} />
              </span>
              <div>
                <strong>{COPY[titleKey]}</strong>
                <span>{COPY[descKey]}</span>
              </div>
            </article>
          ))}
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
