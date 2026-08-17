import type { CSSProperties } from 'react'
import type { Character } from '../types/character'
import { INFINITY_STONES } from '../constants/stones'

interface ProgressRailProps {
  items: Character[]
}

export function ProgressRail({ items }: ProgressRailProps) {
  return (
    <nav className="progress-rail" aria-label="Character chapters">
      <ul>
        {items.map((item, index) => {
          const stone = INFINITY_STONES[index % INFINITY_STONES.length]
          const stoneStyle = { '--stone': stone } as CSSProperties
          return (
            <li key={item.id}>
              <a
                className="progress-rail__dot"
                href={`#${item.id}`}
                data-target={item.id}
                title={item.alias}
                style={stoneStyle}
              >
                <span className="visually-hidden">{item.alias}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
