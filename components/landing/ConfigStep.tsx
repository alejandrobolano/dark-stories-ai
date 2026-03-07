import type { Category, Difficulty } from '@/lib/domain'
import type { Locale } from '@/lib/i18n'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const categoryValues: Category[] = ['psychological', 'crime', 'paranormal', 'absurd', 'realistic']
const difficultyValues: Difficulty[] = ['easy', 'medium', 'hard', 'nightmare']

type ConfigStepProps = Readonly<{
  locale: Locale
  category: Category
  setCategory: (v: Category) => void
  difficulty: Difficulty
  setDifficulty: (v: Difficulty) => void
  timer: number
  setTimer: (v: number) => void
  ranked: boolean
  setRanked: (v: boolean) => void
  onCreate: () => void
  onBack: () => void
}>

function ConfigStep({
  locale, category, setCategory, difficulty, setDifficulty,
  timer, setTimer, ranked, setRanked, onCreate, onBack,
}: ConfigStepProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="animate-fade-up flex w-full max-w-lg flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-serif text-2xl tracking-tight text-foreground">
            {t('landing.createRoom', locale)}
          </h2>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('landing.tagline', locale)}
          </p>
        </div>

        <div className="h-px w-full bg-border" />

        <div className="flex flex-col gap-3">
          <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('config.category', locale)}
          </label>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {categoryValues.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  'flex flex-col gap-1 rounded-lg border px-4 py-3 text-left transition-all',
                  category === c
                    ? 'border-foreground/40 bg-surface-elevated text-foreground'
                    : 'border-border bg-transparent text-muted-foreground hover:border-foreground/20 hover:text-foreground/80'
                )}
              >
                <span className="text-sm font-medium">{t(`category.${c}`, locale)}</span>
                <span className="text-xs text-muted-foreground">{t(`category.${c}.desc`, locale)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('config.difficulty', locale)}
          </label>
          <div className="grid grid-cols-4 gap-2">
            {difficultyValues.map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={cn(
                  'flex flex-col items-center gap-1 rounded-lg border px-3 py-3 transition-all',
                  difficulty === d
                    ? 'border-foreground/40 bg-surface-elevated text-foreground'
                    : 'border-border bg-transparent text-muted-foreground hover:border-foreground/20'
                )}
              >
                <span className="text-sm font-medium">{t(`difficulty.${d}`, locale)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <label htmlFor="timer-range" className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('config.timer', locale)} &mdash; {Math.floor(timer / 60)} {t('config.minutes', locale)}
          </label>
          <input
            id="timer-range"
            type="range"
            min={120}
            max={600}
            step={30}
            value={timer}
            onChange={(e) => setTimer(Number(e.target.value))}
            className="w-full accent-foreground"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>2 {t('config.minutes', locale)}</span>
            <span>10 {t('config.minutes', locale)}</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-foreground">{t('config.ranked', locale)}</span>
            <span className="text-xs text-muted-foreground">{t('config.rankedDesc', locale)}</span>
          </div>
          <button
            onClick={() => setRanked(!ranked)}
            aria-label={t('config.ranked', locale)}
            className={cn(
              'flex h-6 w-11 items-center rounded-full px-0.5 transition-colors',
              ranked ? 'bg-foreground' : 'bg-border'
            )}
          >
            <div
              className={cn(
                'h-5 w-5 rounded-full transition-transform',
                ranked ? 'translate-x-5 bg-background' : 'translate-x-0 bg-muted-foreground'
              )}
            />
          </button>
        </div>

        <div className="h-px w-full bg-border" />

        <div className="flex gap-3">
          <button
            onClick={onBack}
            className="flex-1 rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase text-muted-foreground transition-all hover:text-foreground"
          >
            {t('landing.back', locale)}
          </button>
          <button
            onClick={onCreate}
            className="flex-1 rounded-lg bg-foreground px-6 py-3 text-sm tracking-wide uppercase text-background transition-all hover:bg-foreground/90"
          >
            {t('landing.createRoom', locale)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfigStep