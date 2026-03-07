import { useState } from 'react'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import HowToPlayModal from './HowToPlayModal'

type NameStepProps = Readonly<{
  name: string
  setName: (v: string) => void
  locale: Locale
  setLocale: (l: Locale) => void
  joinRoomCode: string | null
  onSubmit: () => void
  onGoToJoin: () => void
}>

function NameStep({ name, setName, locale, setLocale, joinRoomCode, onSubmit, onGoToJoin }: NameStepProps) {
  const [showHowToPlay, setShowHowToPlay] = useState(false)
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="animate-fade-up flex w-full max-w-md flex-col items-center gap-8">
        <div className="flex items-center gap-2 rounded-full border border-border px-1 py-1">
          <button
            onClick={() => setLocale('en')}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-all',
              locale === 'en'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            EN
          </button>
          <button
            onClick={() => setLocale('es')}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-all',
              locale === 'es'
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            ES
          </button>
        </div>

        <div className="flex flex-col items-center gap-3">
          <h1 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
            {t('landing.title', locale)}
          </h1>
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
            {joinRoomCode
              ? `${t('landing.joiningRoom', locale)} ${joinRoomCode}`
              : t('landing.subtitle', locale)}
          </p>
        </div>

        <div className="h-px w-24 bg-border" />

        <p className="text-center text-sm leading-relaxed text-muted-foreground">
          {t('landing.tagline', locale)}
        </p>

        <div className="flex w-full flex-col gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
            placeholder={t('landing.namePlaceholder', locale)}
            maxLength={20}
            className="w-full border-b border-border bg-transparent px-0 py-3 text-center text-lg text-foreground placeholder:text-muted-foreground/50 focus:border-foreground/50 focus:outline-none transition-colors"
            autoFocus
          />
          {joinRoomCode ? (
            <button
              onClick={onSubmit}
              disabled={!name.trim()}
              className={cn(
                'w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                name.trim()
                  ? 'bg-foreground text-background hover:bg-foreground/90'
                  : 'cursor-not-allowed opacity-30 bg-transparent text-muted-foreground'
              )}
            >
              {t('landing.joinAsSpectator', locale)}
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <button
                onClick={onSubmit}
                disabled={!name.trim()}
                className={cn(
                  'w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                  name.trim()
                    ? 'bg-foreground text-background hover:bg-foreground/90'
                    : 'cursor-not-allowed opacity-30 bg-transparent text-muted-foreground'
                )}
              >
                {t('landing.continue', locale)}
              </button>
              <button
                onClick={onGoToJoin}
                disabled={!name.trim()}
                className={cn(
                  'w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                  name.trim()
                    ? 'text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                    : 'cursor-not-allowed opacity-30 text-muted-foreground'
                )}
              >
                {t('landing.joinRoom', locale)}
              </button>
            </div>
          )}
        </div>

        <button
          onClick={() => setShowHowToPlay(true)}
          className="flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-muted-foreground/40 transition-colors hover:text-muted-foreground/70"
        >
          <span className="text-base leading-none">☠</span>
          {t('howToPlay.button', locale)}
        </button>
      </div>
      <footer className="absolute bottom-6 left-0 right-0 flex justify-center">
        <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground/40">
          Created by Alejandro Bolaño
        </p>
      </footer>
      {showHowToPlay && <HowToPlayModal locale={locale} onClose={() => setShowHowToPlay(false)} />}
    </div>
  )
}

export default NameStep