'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useGameStore } from '@/lib/store'
import { t } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import type { HostResponse } from '@/lib/domain'

export function GameChat() {
  const { room, playerId, sendMessage, respondToMessage, isHost, locale } = useGameStore()
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)
  const hostMode = isHost()

  const handleSend = useCallback(() => {
    if (!input.trim()) return
    sendMessage(input.trim())
    setInput('')
  }, [input, sendMessage])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [room?.chat.length])

  if (!room) return null

  const hostResponseLabel = (resp: HostResponse) => t(`host.${resp}`, locale)

  return (
    <div className="flex h-full flex-col rounded-lg border border-border bg-surface">
      {/* Header */}
      <div className="border-b border-border px-4 py-3">
        <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
          {t('game.discussion', locale)}
        </span>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3" style={{ maxHeight: '360px' }}>
        <div className="flex flex-col gap-2">
          {room.chat.length === 0 && (
            <p className="py-8 text-center text-xs text-muted-foreground/50">
              {t('game.noMessages', locale)}
            </p>
          )}
          {room.chat.map((msg) => (
            <div key={msg.id} className="flex flex-col gap-1">
              <div
                className={cn(
                  'rounded-lg px-3 py-2',
                  msg.type === 'system'
                    ? 'border border-border bg-surface-elevated'
                    : msg.type === 'guess'
                      ? 'border border-accent/30 bg-accent/5'
                      : msg.playerId === playerId
                        ? 'bg-foreground/10'
                        : 'bg-surface-elevated'
                )}
              >
                {msg.type !== 'system' && (
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground">
                    {msg.playerName}
                    {msg.type === 'guess' && ' (guess)'}
                  </span>
                )}
                <p
                  className={cn(
                    'text-sm leading-relaxed',
                    msg.type === 'system'
                      ? 'text-accent/80 italic'
                      : 'text-foreground/90'
                  )}
                >
                  {msg.text}
                </p>
              </div>

              {/* Host response indicator */}
              {msg.hostResponse && (
                <div className="ml-2 flex items-center gap-2">
                  <div
                    className={cn(
                      'rounded px-2 py-0.5 text-[10px] tracking-[0.15em] uppercase',
                      msg.hostResponse === 'yes'
                        ? 'bg-green-500/20 text-green-400'
                        : msg.hostResponse === 'no'
                          ? 'bg-red-500/20 text-red-400'
                          : 'bg-foreground/10 text-muted-foreground'
                    )}
                  >
                    {hostResponseLabel(msg.hostResponse)}
                  </div>
                </div>
              )}

              {/* Host response buttons */}
              {hostMode && msg.type === 'guess' && !msg.hostResponse && msg.playerId !== playerId && (
                <div className="ml-2 flex items-center gap-1">
                  {(['yes', 'no', 'irrelevant'] as HostResponse[]).map((resp) => (
                    <button
                      key={resp}
                      onClick={() => respondToMessage(msg.id, resp)}
                      className={cn(
                        'rounded px-2 py-0.5 text-[10px] tracking-[0.1em] uppercase transition-all',
                        resp === 'yes'
                          ? 'border border-green-500/30 text-green-400 hover:bg-green-500/10'
                          : resp === 'no'
                            ? 'border border-red-500/30 text-red-400 hover:bg-red-500/10'
                            : 'border border-border text-muted-foreground hover:bg-foreground/5'
                      )}
                    >
                      {hostResponseLabel(resp)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('game.typePlaceholder', locale)}
            className="flex-1 rounded-lg border border-border bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-foreground/30 focus:outline-none transition-colors"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={cn(
              'rounded-lg px-4 py-2 text-xs tracking-[0.15em] uppercase transition-all',
              input.trim()
                ? 'bg-foreground text-background'
                : 'cursor-not-allowed bg-border text-muted-foreground/50'
            )}
          >
            {t('game.send', locale)}
          </button>
        </div>
      </div>
    </div>
  )
}
