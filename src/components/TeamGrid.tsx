import { LABELS } from '../constants/labels'
import { extras } from '../data/extras'
import { CharacterPortrait } from './CharacterPortrait'
import { SectionHeading } from './SectionHeading'

export function TeamGrid() {
  return (
    <section className="team-grid" aria-label={LABELS.TEAM}>
      <SectionHeading kicker={LABELS.KICKER_TEAM} title={LABELS.TEAM} stamp={LABELS.STAMP_TEAM} />
      <ul className="team-grid__list">
        {extras.map((character) => (
          <li key={character.id} className="team-card" id={character.id}>
            <CharacterPortrait character={character} className="team-card__media" lazy />
            <div className="team-card__body">
              <p className="team-card__name">{character.name}</p>
              <h3 className="team-card__alias">{character.alias}</h3>
              <p className="team-card__meta">
                {character.age} · {character.role}
              </p>
              <ul className="power-chips power-chips--compact">
                {character.powers.slice(0, 3).map((power) => (
                  <li key={power}>{power}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
