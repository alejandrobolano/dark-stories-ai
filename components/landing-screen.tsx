'use client'

import { useLandingFlow } from '@/hooks/useLandingFlow'
import NameStep from './landing/NameStep'
import JoinStep from './landing/JoinStep'
import ConfigStep from './landing/ConfigStep'

export function LandingScreen() {
  const { currentStep, formData, actions } = useLandingFlow()

  if (currentStep === 'name') {
    return (
      <NameStep
        name={formData.name}
        setName={formData.setName}
        locale={formData.locale}
        setLocale={formData.setLocale}
        joinRoomCode={formData.joinRoomCode}
        onSubmit={actions.handleNameSubmit}
        onGoToJoin={actions.handleGoToJoin}
      />
    )
  }

  if (currentStep === 'join') {
    return (
      <JoinStep
        locale={formData.locale}
        roomCode={formData.roomCode}
        setRoomCode={formData.setRoomCode}
        codeError={formData.codeError}
        setCodeError={formData.setCodeError}
        onJoin={actions.handleJoinWithCode}
        onBack={actions.handleBackFromJoin}
      />
    )
  }

  return (
    <ConfigStep
      locale={formData.locale}
      category={formData.category}
      setCategory={formData.setCategory}
      difficulty={formData.difficulty}
      setDifficulty={formData.setDifficulty}
      timer={formData.timer}
      setTimer={formData.setTimer}
      ranked={formData.ranked}
      setRanked={formData.setRanked}
      onCreate={actions.handleCreateRoom}
      onBack={actions.backStep}
    />
  )
}