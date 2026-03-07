'use client'

import { useState, useCallback } from 'react'
import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LobbyScreen() {
  const {
    room, isHost, setStory, startGame, locale,
    setIsGeneratingStory, isGeneratingStory, leaveRoom,
    addSystemMessage, useFallbackStory: getFallbackStory,
  } = useGameStore()
  const [linkCopied, setLinkCopied] = useState(false)

  const generateStory = useCallback(async () => {
    if (!room) return
    setIsGeneratingStory(true)

    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: room.category,
          difficulty: room.difficulty,
          locale,
        }),
      })

      if (!res.ok) throw new Error('API failed')

      const data = await res.json()
      if (data.story) {
        setStory(data.story)
        addSystemMessage(t('lobby.storyReadyAI', locale))
      } else {
        throw new Error('No story returned')
      }
    } catch {
      const fallback = getFallbackStory(room.category, room.difficulty)
      setStory(fallback)
      addSystemMessage(t('lobby.storyReady', locale))
    } finally {
      setIsGeneratingStory(false)
    }
  }, [room, locale, setStory, setIsGeneratingStory, addSystemMessage, getFallbackStory])

  const shareRoom = useCallback(async () => {
    if (!room) return
    const url = `${window.location.origin}?room=${room.id}&locale=${room.locale || locale}`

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

  if (!room) return null

  const hostPlayer = isHost()
  const storyText = room.story
    ? locale === 'es' && room.story.backstory_es
      ? room.story.backstory_es
      : room.story.backstory
    : null

  const roleLabel = (role: string) => {
    if (role === 'host') return t('lobby.host', locale)
    if (role === 'spectator') return t('lobby.spectator', locale)
    return t('lobby.player', locale)
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8 overflow-hidden">
      {room.story?.image_url && (
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage: `url(${room.story.image_url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'screen',
            opacity: 0.18,
          }}
        />
      )}
      <div className="animate-fade-up relative z-10 flex w-full max-w-xl flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-2">
          <h2
            className="font-serif text-3xl tracking-tight text-foreground"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t('lobby.room', locale)} {room.id}
          </h2>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t(`category.${room.category}`, locale)} / {t(`difficulty.${room.difficulty}`, locale)} / {Math.floor(room.timerDuration / 60)} {t('config.minutes', locale)}
            {room.isRanked ? ` / ${t('config.ranked', locale)}` : ''}
          </p>
        </div>

        <div className="flex justify-center">
          <button
            onClick={shareRoom}
            className="flex items-center gap-2 rounded-full border border-border px-5 py-2 text-xs tracking-wide uppercase text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" x2="12" y1="2" y2="15" />
            </svg>
            {linkCopied ? t('share.copied', locale) : t('lobby.shareRoom', locale)}
          </button>
        </div>

        <div className="h-px w-full bg-border" />

        <div className="flex flex-col gap-3">
          <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {t('lobby.players', locale)} ({room.players.length})
          </label>
          <div className="flex flex-col gap-2">
            {room.players.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'h-2 w-2 rounded-full',
                      p.connected ? 'bg-green-500' : 'bg-muted-foreground'
                    )}
                  />
                  <span className="text-sm text-foreground">{p.name}</span>
                </div>
                <span className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
                  {roleLabel(p.role)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {storyText && (
          <div className="flex flex-col gap-3">
            <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              {t('lobby.storyPreview', locale)}
            </label>
            <div className="rounded-lg border border-border bg-surface p-4">
              <p
                className="story-text text-sm leading-relaxed text-foreground/80"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {storyText.substring(0, 100)}...
              </p>
            </div>
            {hostPlayer && (
              <button
                onClick={generateStory}
                disabled={isGeneratingStory}
                className={cn(
                  'w-full rounded-lg border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                  isGeneratingStory
                    ? 'cursor-wait border-border text-muted-foreground'
                    : 'border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground'
                )}
              >
                {isGeneratingStory ? (
                  <span className="flex items-center justify-center gap-2">
                    <LoadingDots />
                    {t('lobby.generatingStory', locale)}
                  </span>
                ) : (
                  t('lobby.generateNewStory', locale)
                )}
              </button>
            )}
          </div>
        )}

        <div className="h-px w-full bg-border" />

        {hostPlayer ? (
          <div className="flex flex-col gap-3">
            {room.story ? (
              <button
                onClick={startGame}
                className="w-full rounded-lg bg-foreground px-6 py-3 text-sm tracking-wide uppercase text-background transition-all hover:bg-foreground/90"
              >
                {t('lobby.beginSession', locale)}
              </button>
            ) : (
              <button
                onClick={generateStory}
                disabled={isGeneratingStory}
                className={cn(
                  'w-full rounded-lg border px-6 py-3 text-sm tracking-wide uppercase transition-all',
                  isGeneratingStory
                    ? 'cursor-wait border-border text-muted-foreground'
                    : 'border-foreground/40 bg-foreground text-background hover:bg-foreground/90'
                )}
              >
                {isGeneratingStory ? (
                  <span className="flex items-center justify-center gap-2">
                    <LoadingDots />
                    {t('lobby.generatingStory', locale)}
                  </span>
                ) : (
                  t('lobby.generateStory', locale)
                )}
              </button>
            )}
            <button
              onClick={leaveRoom}
              className="w-full rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase text-muted-foreground transition-all hover:text-foreground"
            >
              {t('lobby.leave', locale)}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            {room.story ? (
              <p className="text-sm text-muted-foreground">
                {t('lobby.waitingHost', locale)}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                {t('lobby.waitingHost', locale)}
              </p>
            )}
            <button
              onClick={leaveRoom}
              className="rounded-lg border border-border px-6 py-3 text-sm tracking-wide uppercase text-muted-foreground transition-all hover:text-foreground"
            >
              {t('lobby.leave', locale)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function LoadingDots() {
  return (
    <span className="flex gap-1">
      <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '0ms' }} />
      <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '150ms' }} />
      <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: '300ms' }} />
    </span>
  )
}
