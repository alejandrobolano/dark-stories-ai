import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

type JoinStepProps = Readonly<{
  locale: Locale
  roomCode: string
  setRoomCode: (v: string) => void
  codeError: boolean
  setCodeError: (v: boolean) => void
  onJoin: () => void
  onBack: () => void
}>

function JoinStep({ locale, roomCode, setRoomCode, codeError, setCodeError, onJoin, onBack }: JoinStepProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="animate-fade-up flex w-full max-w-md flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <h1 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl">
            {t('landing.title', locale)}
          </h1>
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground">
            {t('landing.enterCode', locale)}
          </p>
        </div>

        <div className="h-px w-24 bg-border" />

        <div className="flex w-full flex-col gap-4">
          <input
            type="text"
            value={roomCode}
            onChange={(e) => { setRoomCode(e.target.value.toUpperCase()); setCodeError(false) }}
            onKeyDown={(e) => e.key === 'Enter' && onJoin()}
            placeholder={t('landing.roomCodePlaceholder', locale)}
            title={t('landing.enterCode', locale)}
            maxLength={8}
            className={cn(
              'w-full border-b bg-transparent px-0 py-3 text-center text-2xl tracking-[0.4em] font-mono text-foreground placeholder:text-muted-foreground/40 focus:outline-none transition-colors',
              codeError ? 'border-red-500/60 focus:border-red-500/80' : 'border-border focus:border-foreground/50'
            )}
            autoFocus
          />
          {codeError && (
            <p className="text-center text-xs text-red-400">{t('landing.invalidCode', locale)}</p>
          )}
          <button
            onClick={onJoin}
            disabled={roomCode.trim().length < 4}
            className={cn(
              'w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase transition-all',
              roomCode.trim().length >= 4
                ? 'bg-foreground text-background hover:bg-foreground/90'
                : 'cursor-not-allowed opacity-30 bg-transparent text-muted-foreground'
            )}
          >
            {t('landing.joinAsSpectator', locale)}
          </button>
          <button
            onClick={onBack}
            className="w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase text-muted-foreground transition-all hover:text-foreground"
          >
            {t('landing.back', locale)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default JoinStep