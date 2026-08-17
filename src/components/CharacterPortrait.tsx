import { useState } from 'react'
import type { Character } from '../types/character'
import { getInitials } from '../utils/initials'

interface CharacterPortraitProps {
  character: Character
  className: string
  lazy?: boolean
}

export function CharacterPortrait({ character, className, lazy = false }: CharacterPortraitProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`${className} portrait-fallback`}
        style={{ backgroundColor: character.accentColor }}
        role="img"
        aria-label={character.alias}
      >
        <span>{getInitials(character.alias)}</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={character.image}
      alt={`${character.alias} in MCU costume artwork`}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      fetchPriority={lazy ? 'low' : 'high'}
      onError={() => setFailed(true)}
    />
  )
}
