interface SectionHeadingProps {
  kicker: string
  title: string
  stamp: string
}

export function SectionHeading({ kicker, title, stamp }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-heading__ghost" aria-hidden="true">
        {stamp}
      </p>
      <p className="section-heading__stamp">{stamp}</p>
      <p className="section-heading__kicker">{kicker}</p>
      <h2 className="section-heading__title">{title}</h2>
    </header>
  )
}
