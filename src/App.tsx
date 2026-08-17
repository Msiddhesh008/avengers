import { Intro } from './components/Intro'
import { CharacterScene } from './components/CharacterScene'
import { VillainsSection } from './components/VillainsSection'
import { TeamGrid } from './components/TeamGrid'
import { Footer } from './components/Footer'
import { ProgressRail } from './components/ProgressRail'
import { SectionHeading } from './components/SectionHeading'
import { AvengersHud } from './components/AvengersHud'
import { EnergyField } from './components/EnergyField'
import { FilmGrain } from './components/FilmGrain'
import { RepulsorCursor } from './components/RepulsorCursor'
import { LABELS } from './constants/labels'
import { heroes } from './data/heroes'
import { villains } from './data/villains'
import { useGsapScroll } from './hooks/useGsapScroll'
import { useLenis } from './hooks/useLenis'

const railItems = [...heroes, ...villains]

function App() {
  useLenis()
  useGsapScroll()

  return (
    <div className="site comic-site">
      <FilmGrain />
      <EnergyField />
      <AvengersHud />
      <RepulsorCursor />
      <ProgressRail items={railItems} />
      <Intro />
      <section aria-label={LABELS.HEROES}>
        <SectionHeading kicker={LABELS.KICKER_HEROES} title={LABELS.HEROES} stamp={LABELS.STAMP_HEROES} />
        {heroes.map((character) => (
          <CharacterScene key={character.id} character={character} variant="hero" />
        ))}
      </section>
      <VillainsSection />
      <TeamGrid />
      <Footer />
    </div>
  )
}

export default App
