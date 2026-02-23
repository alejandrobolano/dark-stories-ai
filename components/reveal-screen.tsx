'use client'

import { useState, useEffect } from 'react'
import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function RevealScreen() {
  const { room, confirmReveal, showSolution, resetGame, locale } = useGameStore()
  const [glitchActive, setGlitchActive] = useState(true)
  const [textVisible, setTextVisible] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setGlitchActive(false), 300)
    const t2 = setTimeout(() => {
      setTextVisible(true)
      confirmReveal()
    }, 600)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [confirmReveal])

  if (!room || !room.story) return null

  const backstoryText = locale === 'es' && room.story.backstory_es
    ? room.story.backstory_es
    : room.story.backstory

  const solutionText = locale === 'es' && room.story.solution_es
    ? room.story.solution_es
    : room.story.solution

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      {/* Glitch overlay */}
      {glitchActive && (
        <div className="animate-glitch pointer-events-none fixed inset-0 z-50">
          <div className="absolute inset-0 bg-foreground/5" style={{ mixBlendMode: 'difference' }} />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(transparent 50%, oklch(0.08 0.005 250 / 0.5) 50%)',
              backgroundSize: '100% 4px',
            }}
          />
        </div>
      )}

      <div className={cn('flex w-full max-w-2xl flex-col gap-8', textVisible ? 'animate-fade-up' : 'opacity-0')}>
        {/* Header */}
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs tracking-[0.3em] uppercase text-accent">
            {t('reveal.truthRevealed', locale)}
          </span>
          <h2
            className="text-center font-serif text-3xl tracking-tight text-foreground md:text-4xl"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t('reveal.solution', locale)}
          </h2>
        </div>

        <div className="h-px w-full bg-border" />

        {/* Backstory recap */}
        <div className="rounded-lg border border-border bg-surface p-6">
          <label className="mb-3 block text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            {t('reveal.theStory', locale)}
          </label>
          <p
            className="story-text leading-relaxed text-foreground/70"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {backstoryText}
          </p>
        </div>

        {/* Solution */}
        {showSolution && (
          <div className="animate-fade-up rounded-lg border border-accent/30 bg-accent/5 p-6" style={{ animationDelay: '200ms' }}>
            <label className="mb-3 block text-[10px] tracking-[0.2em] uppercase text-accent">
              {t('reveal.theSolution', locale)}
            </label>
            <p
              className="story-text leading-relaxed text-foreground"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {solutionText}
            </p>
          </div>
        )}

        {/* Scores */}
        {showSolution && room.players.filter(p => p.role !== 'spectator' && p.role !== 'host').length > 0 && (
          <div className="animate-fade-up flex flex-col gap-3" style={{ animationDelay: '400ms' }}>
            <label className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
              {t('reveal.scoreboard', locale)}
            </label>
            <div className="flex flex-col gap-2">
              {room.players
                .filter(p => p.role !== 'spectator' && p.role !== 'host')
                .sort((a, b) => b.score - a.score)
                .map((p, i) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-muted-foreground">
                        #{i + 1}
                      </span>
                      <span className="text-sm text-foreground">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-lg text-foreground">
                          {p.score}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{t('reveal.points', locale)}</span>
                      </div>
                      {room.isRanked && (
                        <div className="flex flex-col items-end">
                          <span className="font-mono text-sm text-accent">
                            {p.elo}
                          </span>
                          <span className="text-[10px] text-muted-foreground">ELO</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

        <div className="h-px w-full bg-border" />

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={resetGame}
            className="flex-1 rounded-lg bg-foreground px-6 py-3 text-sm tracking-wide uppercase text-background transition-all hover:bg-foreground/90"
          >
            {t('reveal.playAgain', locale)}
          </button>
        </div>
      </div>
    </div>
  )
}
