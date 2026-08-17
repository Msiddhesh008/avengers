import type { Character } from '../types/character'
import { LABELS } from '../constants/labels'

interface CharacterStatsProps {
  character: Character
}

export function CharacterStats({ character }: CharacterStatsProps) {
  return (
    <>
      <dl className="character-stats">
        <div className="character-scene__reveal">
          <dt>{LABELS.AGE}</dt>
          <dd>{character.age}</dd>
          <span className="character-stats__note">{LABELS.MCU_APPROX}</span>
        </div>
        <div className="character-scene__reveal">
          <dt>{LABELS.ROLE}</dt>
          <dd>{character.role}</dd>
        </div>
        <div className="character-scene__reveal">
          <dt>{LABELS.ORIGIN}</dt>
          <dd>{character.origin}</dd>
        </div>
      </dl>
      <div className="character-scene__reveal">
        <h3 className="character-stats__heading">{LABELS.POWERS}</h3>
        <ul className="power-chips">
          {character.powers.map((power) => (
            <li key={power}>{power}</li>
          ))}
        </ul>
      </div>
      <p className="character-scene__reveal character-stats__bio speech-bubble">{character.bio}</p>
    </>
  )
}
