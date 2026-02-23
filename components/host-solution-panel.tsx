'use client'

import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'

export function HostSolutionPanel() {
  const { room, isHost, hostRevealSolution, locale } = useGameStore()

  if (!room || !isHost() || !room.story) return null

  const solutionText = locale === 'es' && room.story.solution_es
    ? room.story.solution_es
    : room.story.solution

  const handleReveal = () => {
    hostRevealSolution()
  }

  return (
    <div className="flex flex-col gap-3">
      {!room.solutionRevealed ? (
        <button
          onClick={handleReveal}
          className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs tracking-[0.15em] uppercase text-amber-500 transition-all hover:bg-amber-500/20"
        >
          <div className="flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            {t('game.hostRevealSolution', locale) || 'Ver Solución (Solo Host)'}
          </div>
        </button>
      ) : (
        <div
          className="animate-fade-in rounded-lg border border-amber-500/30 bg-gradient-to-br from-amber-500/10 to-orange-500/10 p-4"
        >
          <div className="mb-2 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-500">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            <label className="text-[10px] tracking-[0.3em] uppercase text-amber-500">
              {t('game.solution', locale) || 'Solución'} (Solo tú puedes ver esto)
            </label>
          </div>
          <p
            className="text-sm leading-relaxed text-foreground/90"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {solutionText}
          </p>
        </div>
      )}
    </div>
  )
}
