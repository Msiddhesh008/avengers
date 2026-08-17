import type { CSSProperties } from 'react'
import type { Character, CharacterVariant } from '../types/character'
import { CharacterPortrait } from './CharacterPortrait'
import { CharacterStats } from './CharacterStats'
import { SceneHud } from './SceneHud'

interface CharacterSceneProps {
  character: Character
  variant: CharacterVariant
}

export function CharacterScene({ character, variant }: CharacterSceneProps) {
  const sceneClass = `character-scene character-scene--${variant}`
  const accentStyle = { '--accent': character.accentColor } as CSSProperties

  return (
    <article
      id={character.id}
      className={sceneClass}
      data-character={character.id}
      style={accentStyle}
    >
      <div className="character-scene__visual">
        <CharacterPortrait character={character} className="character-scene__media" />
        <div className="character-scene__embers" />
        <div className="character-scene__grade" />
        <SceneHud alias={character.alias} variant={variant} />
      </div>
      <div className="character-scene__copy">
        <p className="character-scene__kicker character-scene__reveal">{character.name}</p>
        <h2 className="character-scene__name">{character.alias}</h2>
        <CharacterStats character={character} />
      </div>
    </article>
  )
}
