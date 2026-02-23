'use client'

import { useState } from 'react'
import { useGameStore } from '@/lib/store'
import type { Category, Difficulty } from '@/lib/domain'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const categoryValues: Category[] = ['psychological', 'crime', 'paranormal', 'absurd', 'realistic']
const difficultyValues: Difficulty[] = ['easy', 'medium', 'hard', 'nightmare']

export function LandingScreen() {
  const { setPlayerName, createRoom, locale, setLocale, joinRoomCode, joinAsSpectator } = useGameStore()
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('psychological')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [timer, setTimer] = useState(300)
  const [ranked, setRanked] = useState(false)
  const [step, setStep] = useState<'name' | 'config'>('name')

  const handleNameSubmit = () => {
    if (!name.trim()) return
    setPlayerName(name.trim())
    // If there's a room code in the URL, join as spectator directly
    if (joinRoomCode) {
      joinAsSpectator(name.trim())
      return
    }
    setStep('config')
  }

  const handleCreate = () => {
    createRoom({ category, difficulty, timerDuration: timer, isRanked: ranked })
  }

  if (step === 'name') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <div className="animate-fade-up flex w-full max-w-md flex-col items-center gap-8">
          {/* Language toggle */}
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
            <h1 className="font-serif text-4xl tracking-tight text-foreground md:text-5xl" style={{ fontFamily: 'var(--font-playfair)' }}>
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
              onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
              placeholder={t('landing.namePlaceholder', locale)}
              maxLength={20}
              className="w-full border-b border-border bg-transparent px-0 py-3 text-center text-lg text-foreground placeholder:text-muted-foreground/50 focus:border-foreground/50 focus:outline-none transition-colors"
              autoFocus
            />
            <button
              onClick={handleNameSubmit}
              disabled={!name.trim()}
              className={cn(
                'w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                name.trim()
                  ? 'bg-foreground text-background hover:bg-foreground/90'
                  : 'cursor-not-allowed opacity-30 bg-transparent text-muted-foreground'
              )}
            >
              {joinRoomCode ? t('landing.joinAsSpectator', locale) : t('landing.continue', locale)}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      <div className="animate-fade-up flex w-full max-w-lg flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <h2 className="font-serif text-2xl tracking-tight text-foreground" style={{ fontFamily: 'var(--font-playfair)' }}>
            {t('landing.createRoom', locale)}
          </h2>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('landing.tagline', locale)}
          </p>
        </div>

        <div className="h-px w-full bg-border" />

        {/* Category */}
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

        {/* Difficulty */}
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

        {/* Timer */}
        <div className="flex flex-col gap-3">
          <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('config.timer', locale)} &mdash; {Math.floor(timer / 60)} {t('config.minutes', locale)}
          </label>
          <input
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

        {/* Ranked */}
        <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-foreground">{t('config.ranked', locale)}</span>
            <span className="text-xs text-muted-foreground">{t('config.rankedDesc', locale)}</span>
          </div>
          <button
            onClick={() => setRanked(!ranked)}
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
            onClick={() => setStep('name')}
            className="flex-1 rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase text-muted-foreground transition-all hover:text-foreground"
          >
            {t('landing.back', locale)}
          </button>
          <button
            onClick={handleCreate}
            className="flex-1 rounded-lg bg-foreground px-6 py-3 text-sm tracking-wide uppercase text-background transition-all hover:bg-foreground/90"
          >
            {t('landing.createRoom', locale)}
          </button>
        </div>
      </div>
    </div>
  )
}
