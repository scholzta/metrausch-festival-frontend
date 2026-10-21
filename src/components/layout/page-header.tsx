import { OrnamentRule } from './ornament-rule'

interface PageHeaderProps {
  eyebrow: string
  title: string
  note?: string
  children?: React.ReactNode
}

/** The opening block every page shares. */
export function PageHeader({
  eyebrow,
  title,
  note,
  children,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-gold-500/90 text-[0.6rem] tracking-[0.4em] uppercase">
        {eyebrow}
      </span>
      <h1 className="font-display text-vellum-100 mt-3 text-4xl tracking-[0.16em] uppercase sm:text-5xl">
        {title}
      </h1>
      <OrnamentRule className="text-moss-600/70 mt-6 h-4 w-64" />
      {note && (
        <p className="text-vellum-400/70 my-5 max-w-xl text-sm italic">
          {note}
        </p>
      )}
      {children}
    </div>
  )
}
