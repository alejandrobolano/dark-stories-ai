'use client'

import { useMemo } from 'react'
import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

interface CircularTimerProps {
  remaining: number
  total: number
  isUrgent: boolean
}

export function CircularTimer({ remaining, total, isUrgent }: CircularTimerProps) {
  const { locale } = useGameStore()
  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const progress = total > 0 ? remaining / total : 0
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - progress)

  const strokeColor = useMemo(() => {
    if (isUrgent) return 'oklch(0.55 0.2 25)'
    if (progress < 0.25) return 'oklch(0.65 0.15 45)'
    return 'oklch(0.7 0.02 250)'
  }, [isUrgent, progress])

  return (
    <div className={cn('relative flex items-center justify-center', isUrgent && 'animate-heartbeat')}>
      <svg width="140" height="140" viewBox="0 0 120 120" className="-rotate-90">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="oklch(0.2 0.01 250)"
          strokeWidth="3"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-linear"
          style={{
            filter: isUrgent ? 'drop-shadow(0 0 6px oklch(0.5 0.2 25 / 0.5))' : 'none',
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span
          className={cn(
            'font-mono text-2xl tabular-nums tracking-wider',
            isUrgent ? 'text-destructive' : 'text-foreground'
          )}
        >
          {minutes}:{seconds.toString().padStart(2, '0')}
        </span>
        {isUrgent && (
          <span className="text-[10px] tracking-[0.2em] uppercase text-destructive/70">
            {t('game.hurry', locale)}
          </span>
        )}
      </div>
    </div>
  )
}
