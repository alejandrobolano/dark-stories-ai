import { useReducer, useState } from 'react'
import { useGameStore } from '@/lib/store'
import type { Category, Difficulty } from '@/lib/domain'

type Step = 'name' | 'join' | 'config'

type Action =
  | { type: 'SET_STEP'; payload: Step }
  | { type: 'NEXT' }
  | { type: 'BACK' }

const stepReducer = (state: Step, action: Action): Step => {
  switch (action.type) {
    case 'SET_STEP':
      return action.payload
    case 'NEXT':
      if (state === 'name') return 'config'
      if (state === 'join') return 'name'
      return state
    case 'BACK':
      if (state === 'config') return 'name'
      if (state === 'join') return 'name'
      return state
    default:
      return state
  }
}

export const useLandingFlow = () => {
  const { setPlayerName, createRoom, locale, setLocale, joinRoomCode, joinAsSpectator, setJoinRoomCode } = useGameStore()
  const [currentStep, dispatch] = useReducer(stepReducer, 'name')
  const [name, setName] = useState('')
  const [category, setCategory] = useState<Category>('psychological')
  const [difficulty, setDifficulty] = useState<Difficulty>('medium')
  const [timer, setTimer] = useState(300)
  const [ranked, setRanked] = useState(false)
  const [roomCode, setRoomCode] = useState('')
  const [codeError, setCodeError] = useState(false)

  const nextStep = () => dispatch({ type: 'NEXT' })
  const backStep = () => dispatch({ type: 'BACK' })
  const setStep = (step: Step) => dispatch({ type: 'SET_STEP', payload: step })

  const handleNameSubmit = () => {
    if (!name.trim()) return
    setPlayerName(name.trim())
    if (joinRoomCode) {
      joinAsSpectator(name.trim())
      return
    }
    nextStep()
  }

  const handleGoToJoin = () => {
    if (!name.trim()) return
    setPlayerName(name.trim())
    setStep('join')
  }

  const handleJoinWithCode = () => {
    const code = roomCode.trim().toUpperCase()
    if (code.length < 4) {
      setCodeError(true)
      return
    }
    setCodeError(false)
    setJoinRoomCode(code)
    joinAsSpectator(name.trim())
  }

  const handleBackFromJoin = () => {
    setStep('name')
    setCodeError(false)
    setRoomCode('')
  }

  const handleCreateRoom = () => {
    createRoom({ category, difficulty, timerDuration: timer, isRanked: ranked })
  }

  return {
    currentStep,
    formData: {
      name,
      setName,
      category,
      setCategory,
      difficulty,
      setDifficulty,
      timer,
      setTimer,
      ranked,
      setRanked,
      roomCode,
      setRoomCode,
      codeError,
      setCodeError,
      locale,
      setLocale,
      joinRoomCode,
    },
    actions: {
      nextStep,
      backStep,
      setStep,
      handleNameSubmit,
      handleGoToJoin,
      handleJoinWithCode,
      handleBackFromJoin,
      handleCreateRoom,
    },
  }
}