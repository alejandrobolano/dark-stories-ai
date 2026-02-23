'use client'

import { useEffect, useRef, useCallback } from 'react'
import { useGameStore } from '@/lib/store'
import { useMQTTSync } from '@/hooks/use-mqtt-sync'
import type { MQTTMessage } from '@/hooks/use-mqtt-sync'
import { LandingScreen } from '@/components/landing-screen'
import { LobbyScreen } from '@/components/lobby-screen'
import { GameScreen } from '@/components/game-screen'
import { RevealScreen } from '@/components/reveal-screen'
import { FogBackground } from '@/components/fog-background'
import { CursorTrail } from '@/components/cursor-trail'

export default function DarkStoriesApp() {
  const {
    screen, room, setJoinRoomCode, joinAsSpectator, playerName,
    setLocale, isHost, syncRoomState, addSpectatorToRoom,
    setPublishRoomUpdate, setMqttPublish,
  } = useGameStore()

  const publishRef = useRef<((msg: MQTTMessage) => void) | null>(null)

  // Handle URL params for room joining
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const roomCode = params.get('room')
    const urlLocale = params.get('locale')
    if (urlLocale && (urlLocale === 'en' || urlLocale === 'es')) {
      setLocale(urlLocale)
    }
    if (roomCode && !room) {
      setJoinRoomCode(roomCode)
      if (playerName) joinAsSpectator(playerName)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Central MQTT message handler — stable reference via store functions
  const handleMQTTMessage = useCallback((message: MQTTMessage) => {
    if (message.type === 'room-state' && message.payload) {
      // Host should not overwrite its own state from MQTT
      if (isHost()) return
      syncRoomState(message.payload)
    } else if (message.type === 'chat-message' && message.payload) {
      const state = useGameStore.getState()
      // Skip messages already added locally (own messages)
      if (message.payload.playerId === state.playerId) return
      state.receiveMessage(message.payload)
      // Host received a spectator message — broadcast updated room to everyone
      if (isHost()) {
        setTimeout(() => useGameStore.getState().publishRoomUpdate?.(), 30)
      }
    } else if (message.type === 'player-joined' && isHost()) {
      addSpectatorToRoom(message.payload)
    } else if (message.type === 'request-state' && isHost()) {
      const currentRoom = useGameStore.getState().room
      if (currentRoom) {
        setTimeout(() => {
          publishRef.current?.({
            type: 'room-state',
            payload: useGameStore.getState().room,
          })
        }, 150)
      }
    }
  }, [isHost, syncRoomState, addSpectatorToRoom])

  // Called every time MQTT establishes a connection — spectators use this to announce
  const handleMQTTConnect = useCallback(() => {
    if (isHost()) return
    const state = useGameStore.getState()
    const myPlayer = state.room?.players.find(p => p.id === state.playerId)
    if (!myPlayer) return
    console.log('📢 Spectator announcing presence:', myPlayer.name)
    publishRef.current?.({ type: 'player-joined', payload: myPlayer })
    publishRef.current?.({ type: 'request-state', payload: { timestamp: Date.now() } })
  }, [isHost])

  // Single MQTT connection — persists across screen changes
  const { publish } = useMQTTSync({
    roomId: room?.id || null,
    onMessage: handleMQTTMessage,
    onConnect: handleMQTTConnect,
    enabled: !!room,
    isHost: isHost(),
  })

  // Keep publishRef always up to date
  useEffect(() => {
    publishRef.current = publish
  }, [publish])

  // Register mqttPublish for ALL clients so anyone can send chat messages directly
  useEffect(() => {
    if (!room) return
    setMqttPublish(publish)
    return () => setMqttPublish(null)
  }, [publish, room?.id, setMqttPublish]) // eslint-disable-line react-hooks/exhaustive-deps

  // Register publishRoomUpdate in store so all actions can publish — HOST ONLY
  useEffect(() => {
    if (!room || !isHost()) return
    setPublishRoomUpdate(() => {
      const currentRoom = useGameStore.getState().room
      if (currentRoom) {
        publishRef.current?.({ type: 'room-state', payload: currentRoom })
      }
    })
    return () => setPublishRoomUpdate(null)
  }, [room?.id, setPublishRoomUpdate]) // eslint-disable-line react-hooks/exhaustive-deps

  const isRevealing = room?.phase === 'revealing' || room?.phase === 'ended'

  return (
    <main className="relative min-h-screen">
      <FogBackground />
      <CursorTrail />
      <div className="relative z-10">
        {screen === 'landing' && <LandingScreen />}
        {screen === 'lobby' && <LobbyScreen />}
        {screen === 'game' && !isRevealing && <GameScreen />}
        {isRevealing && <RevealScreen />}
      </div>
    </main>
  )
}

