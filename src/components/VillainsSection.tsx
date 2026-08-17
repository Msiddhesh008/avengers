import { LABELS } from '../constants/labels'
import { villains } from '../data/villains'
import { CharacterScene } from './CharacterScene'
import { SectionHeading } from './SectionHeading'

export function VillainsSection() {
  return (
    <section className="villains-block" aria-label={LABELS.VILLAINS}>
      <SectionHeading kicker={LABELS.KICKER_VILLAINS} title={LABELS.VILLAINS} stamp={LABELS.STAMP_VILLAINS} />
      {villains.map((character) => (
        <CharacterScene key={character.id} character={character} variant="villain" />
      ))}
    </section>
  )
}
