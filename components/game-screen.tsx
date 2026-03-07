'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'
import { CircularTimer } from './circular-timer'
import { GameChat } from './game-chat'
import { HostSolutionPanel } from './host-solution-panel'
import { cn } from '@/lib/utils'
import { useSoundEngine } from '@/hooks/use-sound-engine'

export function GameScreen() {
  const {
    room, isHost, tick, requestClue, triggerReveal,
    revealTriggered, addSystemMessage, locale, setStory,
  } = useGameStore()
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const soundEngine = useSoundEngine()
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [heartbeatStarted, setHeartbeatStarted] = useState(false)
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 })
  const [linkCopied, setLinkCopied] = useState(false)

  useEffect(() => {
    if (room?.phase !== 'playing') return
    soundEngine.setEnabled(true)
    soundEngine.startAmbient()
    return () => {
      soundEngine.setEnabled(false)
    }
  }, [room?.phase]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (room?.phase !== 'playing') return;
    if (!isHost()) return;
    if (!room.story || room.story.image_url) return;
    const prompt = room.story.image_prompt
    fetch('/api/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })
      .then((r) => r.json())
      .then((img) => {
        if (img.url && room.story) {
          setStory({ ...room.story, image_url: img.url })
        }
      })
      .catch(() => { /* decorative, ignore */ })
  }, [room?.phase]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (room?.phase === 'playing' && !revealTriggered && isHost()) {
      timerRef.current = setInterval(() => {
        tick()
      }, 1000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [room?.phase, revealTriggered, tick, isHost])

  useEffect(() => {
    if (room && room.phase === 'playing' && room.timerRemaining <= 30 && !heartbeatStarted) {
      setHeartbeatStarted(true)
      if (soundEnabled) {
        soundEngine.startHeartbeat()
        soundEngine.setAmbientVolume(0.18)
      }
    }
    if (room && room.timerRemaining > 30) {
      setHeartbeatStarted(false)
    }
  }, [room?.timerRemaining, room?.phase, heartbeatStarted, soundEnabled]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (revealTriggered && soundEnabled) {
      soundEngine.stopHeartbeat()
      soundEngine.playGlitch()
    }
  }, [revealTriggered]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10
      const y = (e.clientY / window.innerHeight - 0.5) * 10
      setParallaxOffset({ x, y })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const toggleSound = useCallback(() => {
    const next = !soundEnabled
    setSoundEnabled(next)
    soundEngine.setEnabled(next)
    if (next && room?.phase === 'playing') {
      soundEngine.startAmbient()
    }
  }, [soundEnabled, soundEngine, room?.phase])

  const handleClue = useCallback(() => {
    if (!room) return
    if (room.cluesRevealed >= room.maxClues) {
      addSystemMessage(t('game.allCluesRevealed', locale))
      return
    }
    requestClue()
  }, [room, requestClue, addSystemMessage, locale])

  const shareRoom = useCallback(async () => {
    if (!room) return
    const url = `${window.location.origin}?room=${room.id}`
    if (navigator.share) {
      try {
        await navigator.share({
          title: t('share.title', locale),
          text: t('share.text', locale),
          url,
        })
      } catch {}
    } else {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2500)
    }
  }, [room, locale])

  if (!room?.story) return null

  const isUrgent = room.timerRemaining <= 30
  const hostMode = isHost()

  const backstoryText = locale === 'es' && room.story.backstory_es
    ? room.story.backstory_es
    : room.story.backstory

  const roleLabel = (role: string) => {
    if (role === 'host') return t('lobby.host', locale)
    if (role === 'spectator') return t('lobby.spectator', locale)
    return t('lobby.player', locale)
  }

  return (
    <div
      className={cn(
        'relative flex min-h-screen flex-col',
        isUrgent && 'animate-pulse-red'
      )}
    >
      {room.story.image_url && (
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage: `url(${room.story.image_url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'screen',
            opacity: 0.12,
          }}
        />
      )}
      {isUrgent && (
        <div
          className="animate-vignette pointer-events-none fixed inset-0 z-40"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 50%, oklch(0.3 0.15 25 / 0.2) 100%)',
          }}
        />
      )}
      <button
        onClick={toggleSound}
        className="fixed right-4 top-4 z-50 flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs tracking-[0.15em] uppercase text-muted-foreground transition-all hover:text-foreground"
      >
        {soundEnabled ? <SoundOnIcon /> : <SoundOffIcon />}
        {t('game.sound', locale)}
      </button>

      <div className="flex flex-1 flex-col lg:flex-row">
        <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 lg:px-8">
          <div
            className="flex w-full max-w-xl flex-col items-center gap-8"
            style={{
              transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            <CircularTimer
              remaining={room.timerRemaining}
              total={room.timerDuration}
              isUrgent={isUrgent}
            />

            <div
              className="animate-fade-up w-full rounded-xl border border-border bg-surface p-6 md:p-8"
              style={{
                boxShadow: '0 0 40px oklch(0.15 0.01 250 / 0.3), 0 0 80px oklch(0.1 0.005 250 / 0.2)',
              }}
            >
              <label className="mb-4 block text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
                {t('game.darkStory', locale)}
              </label>
              <p
                className="story-text text-lg leading-relaxed text-foreground md:text-xl"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {backstoryText}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                {Array.from({ length: room.maxClues }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'h-2 w-8 rounded-full transition-all',
                      i < room.cluesRevealed
                        ? 'bg-accent animate-shimmer'
                        : 'bg-border'
                    )}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">
                {room.cluesRevealed}/{room.maxClues} {t('game.clues', locale).toLowerCase()}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <HostSolutionPanel />

              <div className="flex flex-wrap justify-center gap-3">
                {hostMode && (
                  <>
                    <button
                      onClick={handleClue}
                      disabled={room.cluesRevealed >= room.maxClues}
                      className={cn(
                        'rounded-lg border px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all',
                        room.cluesRevealed >= room.maxClues
                          ? 'cursor-not-allowed border-border text-muted-foreground/30'
                          : 'border-accent/30 text-accent hover:bg-accent/10'
                      )}
                    >
                      {t('game.revealClue', locale)}
                    </button>
                    <button
                      onClick={triggerReveal}
                      className="rounded-lg border border-foreground/30 px-4 py-2 text-xs tracking-[0.15em] uppercase text-foreground transition-all hover:bg-foreground/10"
                    >
                      {t('game.revealSolution', locale)}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full border-t border-border lg:w-96 lg:border-l lg:border-t-0">
          <div className="h-full p-4">
            <GameChat />
          </div>
        </div>
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {room.players.map((p) => (
              <div key={p.id} className="flex items-center gap-2">
                <div
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    p.connected ? 'bg-green-500' : 'bg-muted-foreground'
                  )}
                />
                <span className="text-xs text-muted-foreground">{p.name}</span>
                <span className="text-[10px] text-muted-foreground/50">({roleLabel(p.role)})</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={shareRoom}
              className="flex items-center gap-1.5 rounded border border-border px-2 py-1 text-[10px] tracking-[0.1em] uppercase text-muted-foreground transition-all hover:text-foreground"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" x2="12" y1="2" y2="15" />
              </svg>
              {linkCopied ? t('share.copied', locale) : t('game.shareRoom', locale)}
            </button>
            <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
              {t('lobby.room', locale)} {room.id}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SoundOnIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function SoundOffIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  )
}
