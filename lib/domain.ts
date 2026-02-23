// Domain types for Dark Stories - AI Live

export type Category = 'psychological' | 'crime' | 'paranormal' | 'absurd' | 'realistic'
export type Difficulty = 'easy' | 'medium' | 'hard' | 'nightmare'
export type Role = 'host' | 'player' | 'spectator'
export type GamePhase = 'lobby' | 'playing' | 'revealing' | 'ended'
export type HostResponse = 'yes' | 'no' | 'irrelevant'

export interface StoryData {
  backstory: string
  solution: string
  difficulty: string
  valid_clue_keywords: string[]
  image_prompt: string
  backstory_es?: string
  solution_es?: string
}

export interface Player {
  id: string
  name: string
  role: Role
  score: number
  elo: number
  cluesUsed: number
  wrongGuesses: number
  connected: boolean
  joinedAt: number
}

export interface ChatMessage {
  id: string
  playerId: string
  playerName: string
  text: string
  timestamp: number
  type: 'message' | 'guess' | 'system' | 'host-response'
  hostResponse?: HostResponse
}

export interface Room {
  id: string
  hostId: string
  players: Player[]
  story: StoryData | null
  phase: GamePhase
  category: Category
  difficulty: Difficulty
  timerDuration: number
  timerRemaining: number
  isRanked: boolean
  cluesRevealed: number
  maxClues: number
  chat: ChatMessage[]
  createdAt: number
  locale?: string // Locale del host para que espectadores vean el juego en el idioma original
  solutionRevealed?: boolean // True when host reveals solution to themselves
}

export interface RoomConfig {
  category: Category
  difficulty: Difficulty
  timerDuration: number
  isRanked: boolean
  playerName: string
}

export function calculateScore(
  base: number,
  timeElapsed: number,
  totalTime: number,
  cluesUsed: number,
  wrongGuesses: number
): number {
  const timeRatio = 1 - timeElapsed / totalTime
  const timePenalty = Math.floor(base * 0.4 * (1 - timeRatio))
  const cluePenalty = cluesUsed * 100
  const guessPenalty = wrongGuesses * 50
  return Math.max(0, base - timePenalty - cluePenalty - guessPenalty)
}

export function calculateElo(
  currentElo: number,
  score: number,
  difficulty: Difficulty
): number {
  const difficultyMultiplier: Record<Difficulty, number> = {
    easy: 0.5,
    medium: 1,
    hard: 1.5,
    nightmare: 2,
  }
  const delta = Math.round((score / 1000) * 32 * difficultyMultiplier[difficulty])
  return currentElo + delta
}

export function generateRoomId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let result = ''
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function generatePlayerId(): string {
  return `p_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}
