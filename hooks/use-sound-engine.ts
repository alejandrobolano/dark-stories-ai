'use client'

import { useRef, useCallback, useEffect } from 'react'

export function useSoundEngine() {
  const ctxRef = useRef<AudioContext | null>(null)
  const masterRef = useRef<GainNode | null>(null)
  const ambientGainRef = useRef<GainNode | null>(null)
  const ambientNodesRef = useRef<AudioNode[]>([])
  const heartbeatRef = useRef<{ source: AudioBufferSourceNode | null; gain: GainNode | null }>({
    source: null,
    gain: null,
  })
  const enabledRef = useRef(false)
  const ambientRunningRef = useRef(false)
  const pendingStartRef = useRef(false)

  const getCtx = useCallback((): AudioContext => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ctxRef.current ??= new (((globalThis as any).AudioContext || (globalThis as any).webkitAudioContext) as typeof AudioContext)()
    return ctxRef.current
  }, [])
  const createReverbImpulse = useCallback((ctx: AudioContext): AudioBuffer => {
    const length = ctx.sampleRate * 4
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c)
      for (let i = 0; i < length; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6)
      }
    }
    return impulse
  }, [])
  const createNoiseBuf = useCallback((ctx: AudioContext, sec = 4): AudioBuffer => {
    const len = ctx.sampleRate * sec
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
    return buf
  }, [])
  const buildAmbientGraph = useCallback((ctx: AudioContext) => {
    if (ambientRunningRef.current) return
    ambientRunningRef.current = true
    const tracked: AudioNode[] = []
    const t = <N extends AudioNode>(n: N): N => { tracked.push(n); return n }

    const master = t(ctx.createGain())
    master.gain.setValueAtTime(0, ctx.currentTime)
    master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 5)
    master.connect(ctx.destination)
    masterRef.current = master

    const ambGain = t(ctx.createGain())
    ambGain.gain.value = 1
    ambGain.connect(master)
    ambientGainRef.current = ambGain

    const convolver = t(ctx.createConvolver())
    convolver.buffer = createReverbImpulse(ctx)
    const revGain = t(ctx.createGain())
    revGain.gain.value = 0.5
    convolver.connect(revGain)
    revGain.connect(ambGain)

    const dry = t(ctx.createGain())
    dry.gain.value = 0.55
    dry.connect(ambGain)

    const osc = (
      freq: number,
      type: OscillatorType,
      gain: number,
      bus: AudioNode,
      lfo?: { hz: number; depth: number },
    ) => {
      const o = t(ctx.createOscillator())
      const g = t(ctx.createGain())
      o.type = type
      o.frequency.value = freq
      g.gain.value = gain
      o.connect(g)
      g.connect(bus)
      g.connect(convolver)
      if (lfo) {
        const lo = t(ctx.createOscillator())
        const lg = t(ctx.createGain())
        lo.type = 'sine'
        lo.frequency.value = lfo.hz
        lg.gain.value = lfo.depth
        lo.connect(lg)
        lg.connect(g.gain)
        lo.start()
      }
      o.start()
    }

    const noise = (
      filterType: BiquadFilterType,
      filterHz: number,
      filterQ: number,
      gain: number,
      bus: AudioNode,
      lfo?: { hz: number; depth: number },
    ) => {
      const src = t(ctx.createBufferSource())
      src.buffer = createNoiseBuf(ctx, 5)
      src.loop = true
      const f = t(ctx.createBiquadFilter())
      f.type = filterType
      f.frequency.value = filterHz
      f.Q.value = filterQ
      const g = t(ctx.createGain())
      g.gain.value = gain
      src.connect(f)
      f.connect(g)
      g.connect(bus)
      if (lfo) {
        const lo = t(ctx.createOscillator())
        const lg = t(ctx.createGain())
        lo.type = 'sine'
        lo.frequency.value = lfo.hz
        lg.gain.value = lfo.depth
        lo.connect(lg)
        lg.connect(g.gain)
        lo.start()
      }
      src.start()
    }
    osc(38,    'sine',     0.22, dry,       { hz: 0.07, depth: 0.1 })
    osc(55,    'sine',     0.1,  dry,       { hz: 0.11, depth: 0.04 })
    osc(82.5,  'sine',     0.07, dry,       { hz: 0.05, depth: 0.02 })
    const padF = t(ctx.createBiquadFilter())
    padF.type = 'lowpass'
    padF.frequency.value = 300
    padF.Q.value = 1.6
    padF.connect(dry)
    padF.connect(convolver)
    osc(110,   'triangle', 0.06,  padF,   { hz: 0.17, depth: 0.028 })
    osc(155.6, 'triangle', 0.038, padF,   { hz: 0.13, depth: 0.016 })

    noise('lowpass',  100, 0.7, 0.055, dry)
    noise('bandpass', 850, 0.2, 0.018, convolver, { hz: 0.05, depth: 0.01 })
    noise('bandpass', 2800, 0.5, 0.006, convolver, { hz: 0.08, depth: 0.003 })

    const whisperG = t(ctx.createGain())
    whisperG.gain.setValueAtTime(0, ctx.currentTime)
    whisperG.gain.linearRampToValueAtTime(0.022, ctx.currentTime + 9)
    const whisperO = t(ctx.createOscillator())
    whisperO.type = 'sine'
    whisperO.frequency.value = 220
    whisperO.connect(whisperG)
    whisperG.connect(convolver)
    const wLfo = t(ctx.createOscillator())
    const wLfoG = t(ctx.createGain())
    wLfo.frequency.value = 0.035
    wLfoG.gain.value = 0.012
    wLfo.connect(wLfoG)
    wLfoG.connect(whisperG.gain)
    wLfo.start()
    whisperO.start()

    osc(3520, 'sine', 0.004, convolver, { hz: 0.09, depth: 0.002 })

    ambientNodesRef.current = tracked
  }, [createReverbImpulse, createNoiseBuf])

  const stopAmbient = useCallback(() => {
    ambientRunningRef.current = false
    for (const node of ambientNodesRef.current) {
      try {
        if (node instanceof OscillatorNode || node instanceof AudioBufferSourceNode) {
          node.stop()
        }
      } catch { /* already stopped */ }
      try { node.disconnect() } catch { /* ignore */ }
    }
    ambientNodesRef.current = []
    try { masterRef.current?.disconnect() } catch { /* ignore */ }
    masterRef.current = null
    ambientGainRef.current = null
  }, [])

  const startAmbient = useCallback(() => {
    if (!enabledRef.current) return
    if (ambientRunningRef.current) return
    const ctx = getCtx()

    if (ctx.state === 'running') {
      buildAmbientGraph(ctx)
      return
    }

    pendingStartRef.current = true
    const unlock = () => {
      if (!enabledRef.current) return
      ctx.resume().then(() => {
        if (pendingStartRef.current) {
          pendingStartRef.current = false
          buildAmbientGraph(ctx)
        }
      }).catch(() => {})
    }
    document.addEventListener('click',      unlock, { once: true })
    document.addEventListener('keydown',    unlock, { once: true })
    document.addEventListener('touchstart', unlock, { once: true })

    ctx.resume().then(() => {
      if (pendingStartRef.current && ctx.state === 'running') {
        pendingStartRef.current = false
        buildAmbientGraph(ctx)
      }
    }).catch(() => {})
  }, [getCtx, buildAmbientGraph])
  const generateHeartbeatBuffer = useCallback((ctx: AudioContext): AudioBuffer => {
    const sr = ctx.sampleRate
    const buf = ctx.createBuffer(1, sr * 1.2, sr)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) {
      const t2 = i / sr
      const b1 = t2 < 0.12 ? Math.sin(2 * Math.PI * 40 * t2) * Math.exp(-t2 * 25) : 0
      const b2 = t2 > 0.25 && t2 < 0.37
        ? Math.sin(2 * Math.PI * 35 * (t2 - 0.25)) * Math.exp(-(t2 - 0.25) * 30) * 0.7 : 0
      d[i] = (b1 + b2) * 0.65
    }
    return buf
  }, [])

  const startHeartbeat = useCallback(() => {
    if (!enabledRef.current) return
    const ctx = getCtx()
    if (heartbeatRef.current.source) {
      try { heartbeatRef.current.source.stop() } catch { /* ignore */ }
    }
    const src = ctx.createBufferSource()
    const gain = ctx.createGain()
    src.buffer = generateHeartbeatBuffer(ctx)
    src.loop = true
    gain.gain.value = 0.35
    src.connect(gain)
    gain.connect(ctx.destination)
    src.start()
    heartbeatRef.current = { source: src, gain }
  }, [getCtx, generateHeartbeatBuffer])

  const stopHeartbeat = useCallback(() => {
    if (heartbeatRef.current.source) {
      try { heartbeatRef.current.source.stop() } catch { /* ignore */ }
      heartbeatRef.current.source = null
    }
  }, [])
  const playGlitch = useCallback(() => {
    if (!enabledRef.current) return
    const ctx = getCtx()
    const sr = ctx.sampleRate
    const dur = 0.6
    const buf = ctx.createBuffer(1, sr * dur, sr)
    const d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) {
      const t2 = i / sr
      const glitch = (Math.random() * 2 - 1) * Math.exp(-t2 * 7) * 0.55
      const sweep  = Math.sin(2 * Math.PI * (120 + t2 * 2800) * t2) * Math.exp(-t2 * 5) * 0.28
      d[i] = glitch + sweep
    }
    const src = ctx.createBufferSource()
    const gain = ctx.createGain()
    src.buffer = buf
    gain.gain.value = 0.3
    src.connect(gain)
    gain.connect(ctx.destination)
    src.start()
  }, [getCtx])
  const setEnabled = useCallback((enabled: boolean) => {
    enabledRef.current = enabled
    if (enabled) {
      startAmbient()
    } else {
      pendingStartRef.current = false
      stopAmbient()
      stopHeartbeat()
    }
  }, [startAmbient, stopAmbient, stopHeartbeat])

  const setAmbientVolume = useCallback((vol: number) => {
    const ctx = ctxRef.current
    if (ambientGainRef.current && ctx) {
      ambientGainRef.current.gain.setTargetAtTime(vol, ctx.currentTime, 0.5)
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
