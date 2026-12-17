interface Props {
  id: string
  eyebrow: string
  title: string
  className?: string
}

export function SectionHeading({ id, eyebrow, title, className = '' }: Props) {
  return (
    <header className={`mb-12 ${className}`} data-reveal>
      <p className="font-display text-accent mb-3 text-sm font-medium tracking-[0.25em] uppercase">
        {eyebrow}
      </p>
      <h2 id={id} className="text-4xl leading-tight font-bold sm:text-5xl">
        {title}
      </h2>
    </header>
  )
}
