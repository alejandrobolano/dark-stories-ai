'use client'

import { useRef, useCallback, useEffect } from 'react'

interface AudioAsset {
  buffer: AudioBuffer | null
  source: AudioBufferSourceNode | null
  gain: GainNode | null
}

export function useSoundEngine() {
  const ctxRef = useRef<AudioContext | null>(null)
  const ambientRef = useRef<AudioAsset>({ buffer: null, source: null, gain: null })
  const heartbeatRef = useRef<AudioAsset>({ buffer: null, source: null, gain: null })
  const enabledRef = useRef(false)

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext()
    }
    return ctxRef.current
  }, [])

  const generateAmbientBuffer = useCallback(() => {
    const ctx = getCtx()
    const duration = 8
    const sampleRate = ctx.sampleRate
    const length = duration * sampleRate
    const buffer = ctx.createBuffer(2, length, sampleRate)

    for (let channel = 0; channel < 2; channel++) {
      const data = buffer.getChannelData(channel)
      for (let i = 0; i < length; i++) {
        const t = i / sampleRate
        // Deep drone with slow modulation
        const drone = Math.sin(2 * Math.PI * 55 * t) * 0.15
        const mod = Math.sin(2 * Math.PI * 0.1 * t) * 0.5 + 0.5
        const noise = (Math.random() * 2 - 1) * 0.02
        const breath = Math.sin(2 * Math.PI * 0.25 * t) * 0.03
        // Filtered low rumble
        const rumble = Math.sin(2 * Math.PI * 32 * t + Math.sin(2 * Math.PI * 0.05 * t) * 3) * 0.08
        data[i] = (drone * mod + noise + breath + rumble) * 0.3
      }
    }
    return buffer
  }, [getCtx])

  const generateHeartbeatBuffer = useCallback(() => {
    const ctx = getCtx()
    const duration = 1.2
    const sampleRate = ctx.sampleRate
    const length = duration * sampleRate
    const buffer = ctx.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate
      // Two-beat heartbeat pattern
      const beat1 = t < 0.12 ? Math.sin(2 * Math.PI * 40 * t) * Math.exp(-t * 25) : 0
      const beat2 = t > 0.25 && t < 0.37
        ? Math.sin(2 * Math.PI * 35 * (t - 0.25)) * Math.exp(-(t - 0.25) * 30) * 0.7
        : 0
      data[i] = (beat1 + beat2) * 0.6
    }
    return buffer
  }, [getCtx])

  const generateGlitchBuffer = useCallback(() => {
    const ctx = getCtx()
    const duration = 0.3
    const sampleRate = ctx.sampleRate
    const length = duration * sampleRate
    const buffer = ctx.createBuffer(1, length, sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < length; i++) {
      const t = i / sampleRate
      const glitch = (Math.random() * 2 - 1) * Math.exp(-t * 10) * 0.4
      const sweep = Math.sin(2 * Math.PI * (200 + t * 2000) * t) * Math.exp(-t * 8) * 0.2
      data[i] = glitch + sweep
    }
    return buffer
  }, [getCtx])

  const startAmbient = useCallback(() => {
    if (!enabledRef.current) return
    const ctx = getCtx()
    if (ctx.state === 'suspended') ctx.resume()

    if (!ambientRef.current.buffer) {
      ambientRef.current.buffer = generateAmbientBuffer()
    }

    if (ambientRef.current.source) {
      try { ambientRef.current.source.stop() } catch {}
    }

    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = ambientRef.current.buffer
    source.loop = true
    gain.gain.value = 0.12
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()

    ambientRef.current.source = source
    ambientRef.current.gain = gain
  }, [getCtx, generateAmbientBuffer])

  const stopAmbient = useCallback(() => {
    if (ambientRef.current.source) {
      try { ambientRef.current.source.stop() } catch {}
      ambientRef.current.source = null
    }
  }, [])

  const startHeartbeat = useCallback(() => {
    if (!enabledRef.current) return
    const ctx = getCtx()

    if (!heartbeatRef.current.buffer) {
      heartbeatRef.current.buffer = generateHeartbeatBuffer()
    }

    if (heartbeatRef.current.source) {
      try { heartbeatRef.current.source.stop() } catch {}
    }

    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = heartbeatRef.current.buffer
    source.loop = true
    gain.gain.value = 0.3
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()

    heartbeatRef.current.source = source
    heartbeatRef.current.gain = gain
  }, [getCtx, generateHeartbeatBuffer])

  const stopHeartbeat = useCallback(() => {
    if (heartbeatRef.current.source) {
      try { heartbeatRef.current.source.stop() } catch {}
      heartbeatRef.current.source = null
    }
  }, [])

  const playGlitch = useCallback(() => {
    if (!enabledRef.current) return
    const ctx = getCtx()
    const buffer = generateGlitchBuffer()
    const source = ctx.createBufferSource()
    const gain = ctx.createGain()
    source.buffer = buffer
    gain.gain.value = 0.25
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()
  }, [getCtx, generateGlitchBuffer])

  const setEnabled = useCallback((enabled: boolean) => {
    enabledRef.current = enabled
    if (enabled) {
      startAmbient()
    } else {
      stopAmbient()
      stopHeartbeat()
    }
  }, [startAmbient, stopAmbient, stopHeartbeat])

  const setAmbientVolume = useCallback((vol: number) => {
    if (ambientRef.current.gain) {
      ambientRef.current.gain.gain.value = vol
    }
  }, [])

  useEffect(() => {
    return () => {
      stopAmbient()
      stopHeartbeat()
    }
  }, [stopAmbient, stopHeartbeat])

  return {
    setEnabled,
    startAmbient,
    stopAmbient,
    startHeartbeat,
    stopHeartbeat,
    playGlitch,
    setAmbientVolume,
    isEnabled: () => enabledRef.current,
  }
}
