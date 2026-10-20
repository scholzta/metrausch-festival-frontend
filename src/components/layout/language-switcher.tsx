import { Languages } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useLanguage } from '@/hooks/use-language.ts'

/**
 * The button that changes the language of the site.
 *
 * It shows the two letters of the language in use; the menu below holds
 * every language, each written in itself.
 */
export function LanguageSwitcher() {
  const { language, setLanguage, languages, t } = useLanguage()

  const current =
    languages.find((entry) => entry.code === language) ?? languages[0]!

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="lg"
          aria-label={t('language.switch')}
          className="border-moss-600/60 bg-canopy-900/60 font-display text-vellum-200 hover:border-moss-400 hover:bg-canopy-800 hover:text-gold-200 shrink-0 rounded-none text-[0.68rem] tracking-[0.24em] uppercase"
        >
          <Languages className="size-3.5" />
          <span className="sr-only sm:not-sr-only">
            {current.code.toUpperCase()}
          </span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="border-moss-600/50 bg-canopy-900/98 w-48 rounded-none"
      >
        <DropdownMenuLabel className="text-vellum-400/70 font-display text-[0.58rem] tracking-[0.22em] uppercase">
          {t('language.label')}
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-canopy-700/70" />

        {languages.map((entry) => (
          <DropdownMenuItem
            key={entry.code}
            onSelect={() => setLanguage(entry.code)}
            className="font-display text-[0.66rem] tracking-[0.2em] uppercase"
          >
            <span
              aria-hidden="true"
              className={
                entry.code === language
                  ? 'text-gold-300 bg-gold-400 mr-2 size-1.5 rotate-45'
                  : 'mr-2 size-1.5'
              }
            />
            {entry.nativeName}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
