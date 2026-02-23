'use client'

import { create } from 'zustand'
import type {
  Room, Player, ChatMessage, StoryData,
  Category, Difficulty, HostResponse
} from './domain'
import {
  generateRoomId, generatePlayerId, calculateScore, calculateElo
} from './domain'
import { fallbackStories } from './fallback-stories'
import type { Locale } from './i18n'

interface GameState {
  // Player identity
  playerId: string
  playerName: string
  // Room state
  room: Room | null
  // UI state
  screen: 'landing' | 'lobby' | 'game'
  isGeneratingStory: boolean
  revealTriggered: boolean
  showSolution: boolean
  // i18n
  locale: Locale
  // Sharing
  joinRoomCode: string | null

  // Actions
  setPlayerName: (name: string) => void
  createRoom: (config: {
    category: Category
    difficulty: Difficulty
    timerDuration: number
    isRanked: boolean
  }) => void
  joinRoom: (roomId: string) => void
  leaveRoom: () => void
  setStory: (story: StoryData) => void
  startGame: () => void
  tick: () => void
  sendMessage: (text: string) => void
  respondToMessage: (messageId: string, response: HostResponse) => void
  requestClue: () => number
  triggerReveal: () => void
  confirmReveal: () => void
  resetGame: () => void
  setScreen: (screen: 'landing' | 'lobby' | 'game') => void
  setIsGeneratingStory: (v: boolean) => void
  addSystemMessage: (text: string) => void
  getMyPlayer: () => Player | null
  isHost: () => boolean
  useFallbackStory: (category: Category, difficulty: Difficulty) => StoryData
  setLocale: (locale: Locale) => void
  setJoinRoomCode: (code: string | null) => void
  joinAsSpectator: (playerName: string) => void
  syncRoomState: (room: Room) => void
  hostRevealSolution: () => void
  publishRoomUpdate: (() => void) | null
  setPublishRoomUpdate: (fn: (() => void) | null) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  mqttPublish: ((msg: any) => void) | null
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setMqttPublish: (fn: ((msg: any) => void) | null) => void
  receiveMessage: (msg: ChatMessage) => void
  addSpectatorToRoom: (player: Player) => void
}

export const useGameStore = create<GameState>((set, get) => ({
  playerId: '',
  playerName: '',
  room: null,
  screen: 'landing',
  isGeneratingStory: false,
  revealTriggered: false,
  showSolution: false,
  locale: 'en' as Locale,
  joinRoomCode: null,
  publishRoomUpdate: null,
  mqttPublish: null,

  setPlayerName: (name) => set({ playerName: name }),

  createRoom: (config) => {
    const pid = generatePlayerId()
    const roomId = generateRoomId()
    const currentLocale = get().locale
    const player: Player = {
      id: pid,
      name: get().playerName || 'Host',
      role: 'host',
      score: 0,
      elo: 1000,
      cluesUsed: 0,
      wrongGuesses: 0,
      connected: true,
      joinedAt: Date.now(),
    }
    const room: Room = {
      id: roomId,
      hostId: pid,
      players: [player],
      story: null,
      phase: 'lobby',
      category: config.category,
      difficulty: config.difficulty,
      timerDuration: config.timerDuration,
      timerRemaining: config.timerDuration,
      isRanked: config.isRanked,
      cluesRevealed: 0,
      maxClues: 3,
      chat: [],
      createdAt: Date.now(),
      locale: currentLocale, // Guardar idioma del host
    }
    set({ playerId: pid, room, screen: 'lobby' })
  },

  joinRoom: (roomId) => {
    const room = get().room
    if (!room || room.id !== roomId) return
    const pid = generatePlayerId()
    const player: Player = {
      id: pid,
      name: get().playerName || 'Player',
      role: room.phase === 'playing' ? 'spectator' : 'player',
      score: 0,
      elo: 1000,
      cluesUsed: 0,
      wrongGuesses: 0,
      connected: true,
      joinedAt: Date.now(),
    }
    set({
      playerId: pid,
      room: { ...room, players: [...room.players, player] },
    })
    get().publishRoomUpdate?.()
  },

  leaveRoom: () => {
    set({ room: null, screen: 'landing', revealTriggered: false, showSolution: false })
  },

  setStory: (story) => {
    const room = get().room
    if (!room) return
    set({ room: { ...room, story } })
    get().publishRoomUpdate?.()
  },

  startGame: () => {
    const room = get().room
    if (!room || !room.story) return
    set({
      room: {
        ...room,
        phase: 'playing',
        timerRemaining: room.timerDuration,
      },
      screen: 'game',
      revealTriggered: false,
      showSolution: false,
    })
    // Read publishRoomUpdate AFTER set() so it always picks up the latest reference
    get().publishRoomUpdate?.()
  },

  tick: () => {
    const room = get().room
    if (!room || room.phase !== 'playing') return
    const next = room.timerRemaining - 1
    if (next <= 0) {
      set({
        room: { ...room, timerRemaining: 0, phase: 'revealing' },
        revealTriggered: true,
      })
      get().publishRoomUpdate?.()
    } else {
      set({ room: { ...room, timerRemaining: next } })
      get().publishRoomUpdate?.()
    }
  },

  sendMessage: (text) => {
    const room = get().room
    const { playerId, playerName } = get()
    if (!room) return
    const msg: ChatMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      playerId,
      playerName: playerName || 'Anonymous',
      text,
      timestamp: Date.now(),
      type: text.startsWith('!guess') ? 'guess' : 'message',
    }
    set({ room: { ...room, chat: [...room.chat, msg] } })
    // Publish dedicated chat-message for real-time delivery to all clients
    get().mqttPublish?.({ type: 'chat-message', payload: msg })
    // Host also broadcasts full room-state so latecomers stay in sync
    if (get().isHost()) get().publishRoomUpdate?.()
  },

  respondToMessage: (messageId, response) => {
    const room = get().room
    if (!room) return
    const chat = room.chat.map(m =>
      m.id === messageId ? { ...m, hostResponse: response } : m
    )
    set({ room: { ...room, chat } })
    get().publishRoomUpdate?.()
  },

  requestClue: () => {
    const room = get().room
    if (!room || !room.story || room.cluesRevealed >= room.maxClues) return room?.cluesRevealed ?? 0
    const newCount = room.cluesRevealed + 1
    const keyword = room.story.valid_clue_keywords[newCount - 1] || 'unknown'
    const sysMsg: ChatMessage = {
      id: `sys_${Date.now()}`,
      playerId: 'system',
      playerName: 'System',
      text: `Clue #${newCount}: The keyword "${keyword}" is relevant to the solution.`,
      timestamp: Date.now(),
      type: 'system',
    }
    set({ room: { ...room, cluesRevealed: newCount, chat: [...room.chat, sysMsg] } })
    get().publishRoomUpdate?.()
    return newCount
  },

  triggerReveal: () => {
    const room = get().room
    if (!room) return
    set({
      room: { ...room, phase: 'revealing' },
      revealTriggered: true,
    })
    get().publishRoomUpdate?.()
  },

  confirmReveal: () => {
    const room = get().room
    if (!room) return
    const timeElapsed = room.timerDuration - room.timerRemaining
    const updatedPlayers = room.players.map(p => {
      if (p.role === 'spectator') return p
      const score = calculateScore(1000, timeElapsed, room.timerDuration, room.cluesRevealed, p.wrongGuesses)
      const elo = room.isRanked
        ? calculateElo(p.elo, score, room.difficulty as 'easy' | 'medium' | 'hard' | 'nightmare')
        : p.elo
      return { ...p, score, elo, cluesUsed: room.cluesRevealed }
    })
    set({
      room: { ...room, phase: 'ended', players: updatedPlayers },
      showSolution: true,
    })
    get().publishRoomUpdate?.()
  },

  resetGame: () => {
    const room = get().room
    if (!room) return
    set({
      room: {
        ...room,
        story: null,
        phase: 'lobby',
        timerRemaining: room.timerDuration,
        cluesRevealed: 0,
        chat: [],
        players: room.players.map(p => ({
          ...p,
          score: 0,
          cluesUsed: 0,
          wrongGuesses: 0,
        })),
      },
      screen: 'lobby',
      revealTriggered: false,
      showSolution: false,
      isGeneratingStory: false,
    })
    get().publishRoomUpdate?.()
  },

  setScreen: (screen) => set({ screen }),
  setIsGeneratingStory: (v) => set({ isGeneratingStory: v }),

  addSystemMessage: (text) => {
    const room = get().room
    if (!room) return
    const msg: ChatMessage = {
      id: `sys_${Date.now()}`,
      playerId: 'system',
      playerName: 'System',
      text,
      timestamp: Date.now(),
      type: 'system',
    }
    set({ room: { ...room, chat: [...room.chat, msg] } })
  },

  getMyPlayer: () => {
    const { room, playerId } = get()
    if (!room) return null
    return room.players.find(p => p.id === playerId) || null
  },

  isHost: () => {
    const { room, playerId } = get()
    return room?.hostId === playerId
  },

  useFallbackStory: (category, difficulty) => {
    const matching = fallbackStories.filter(s => s.difficulty === difficulty)
    const pool = matching.length > 0 ? matching : fallbackStories
    return pool[Math.floor(Math.random() * pool.length)]
  },

  setLocale: (locale) => set({ locale }),

  setJoinRoomCode: (code) => set({ joinRoomCode: code }),

  syncRoomState: (room: Room) => {
    const currentRoom = get().room
    const currentPlayerId = get().playerId
    
    console.log('🔄 Syncing room state:', {
      incomingPhase: room.phase,
      hasStory: !!room.story,
      currentPhase: currentRoom?.phase,
      playersCount: room.players.length,
      locale: room.locale
    })
    
    // Only sync if this is the same room
    if (currentRoom?.id === room.id) {
      // Preserve host-only solution visibility
      const isHost = get().isHost()
      if (!isHost && room.solutionRevealed) {
        delete room.solutionRevealed
      }
      
      // Merge our player info if we're a spectator
      const myPlayer = room.players.find(p => p.id === currentPlayerId)
      if (!myPlayer) {
        // Add ourselves to the player list if not present
        const ourPlayer = currentRoom.players.find(p => p.id === currentPlayerId)
        if (ourPlayer) {
          room.players = [...room.players, ourPlayer]
        }
      }
      
      // Update screen based on game phase
      let newScreen = get().screen
      if (room.phase === 'playing' && (newScreen === 'lobby' || newScreen === 'landing')) {
        newScreen = 'game'
      } else if ((room.phase === 'revealing' || room.phase === 'ended') && newScreen !== 'game') {
        newScreen = 'game' // page.tsx will render RevealScreen when phase is revealing/ended
      } else if (room.phase === 'lobby' && newScreen === 'game') {
        newScreen = 'lobby'
      }

      // Sync revealTriggered so spectators transition to reveal screen
      const newRevealTriggered = room.phase === 'revealing' || room.phase === 'ended'

      // Aplicar locale del host si no somos el host
      const updates: any = { room, screen: newScreen, revealTriggered: newRevealTriggered }
      if (!isHost && room.locale && room.locale !== get().locale) {
        updates.locale = room.locale as Locale
        console.log('🌍 Applying host locale:', room.locale)
      }

      set(updates)
    }
  },

  hostRevealSolution: () => {
    const room = get().room
    const isHost = get().isHost()
    if (!room || !isHost) return
    set({ room: { ...room, solutionRevealed: true } })
  },

  setPublishRoomUpdate: (fn: (() => void) | null) => set({ publishRoomUpdate: fn }),

  setMqttPublish: (fn) => set({ mqttPublish: fn }),

  receiveMessage: (msg: ChatMessage) => {
    const room = get().room
    if (!room) return
    // Dedup — ignore if already present
    if (room.chat.find(m => m.id === msg.id)) return
    set({ room: { ...room, chat: [...room.chat, msg] } })
  },

  addSpectatorToRoom: (player: Player) => {
    const room = get().room
    if (!room) return
    // Avoid duplicates
    const alreadyIn = room.players.find(p => p.id === player.id)
    if (alreadyIn) return
    const updatedRoom = { ...room, players: [...room.players, player] }
    set({ room: updatedRoom })
    get().publishRoomUpdate?.()
  },

  joinAsSpectator: (playerName: string) => {
    const code = get().joinRoomCode
    if (!code) return
    const pid = generatePlayerId()
    const player: Player = {
      id: pid,
      name: playerName || 'Spectator',
      role: 'spectator',
      score: 0,
      elo: 1000,
      cluesUsed: 0,
      wrongGuesses: 0,
      connected: true,
      joinedAt: Date.now(),
    }
    
    // Create minimal room state that will be replaced by MQTT sync
    const room: Room = {
      id: code,
      hostId: '', // Will be updated from MQTT
      players: [player],
      story: null,
      phase: 'lobby',
      category: 'psychological',
      difficulty: 'medium',
      timerDuration: 300,
      timerRemaining: 300,
      isRanked: false,
      cluesRevealed: 0,
      maxClues: 3,
      chat: [],
      createdAt: Date.now(),
    }
    set({ 
      playerId: pid, 
      playerName,
      room, 
      screen: 'lobby' 
    })
  },
}))
