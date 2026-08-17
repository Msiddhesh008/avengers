import { LABELS } from '../constants/labels'
import { AvengersMark } from './AvengersMark'
import { ComicBurst } from './ComicBurst'

const LETTERS = LABELS.ASSEMBLE.split('')

export function Intro() {
  return (
    <section className="intro" aria-label={LABELS.SITE_TITLE}>
      <div className="intro__bg" />
      <div className="intro__dots" />
      <ComicBurst className="intro__burst" />
      <AvengersMark className="intro__mark" />
      <div className="intro__flash" />
      <div className="intro__content">
        <p className="intro__bubble intro__meta">AVENGERS... ASSEMBLE!</p>
        <p className="intro__kicker intro__meta">{LABELS.INTRO_KICKER}</p>
        <h1 className="intro__title">
          {LETTERS.map((letter, index) => (
            <span className="intro__letter" key={`${letter}-${String(index)}`}>
              {letter}
            </span>
          ))}
        </h1>
        <p className="intro__tagline intro__meta">{LABELS.INTRO_TAGLINE}</p>
      </div>
      <p className="intro__scroll intro__meta">{LABELS.SCROLL}</p>
    </section>
  )
}
