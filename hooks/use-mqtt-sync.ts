'use client'

import { useEffect, useRef, useCallback } from 'react'

export type MQTTMessage = 
  | { type: 'room-state'; payload: any }
  | { type: 'chat-message'; payload: any }
  | { type: 'player-joined'; payload: any }
  | { type: 'player-left'; payload: any }
  | { type: 'game-start'; payload: any }
  | { type: 'timer-tick'; payload: number }
  | { type: 'clue-revealed'; payload: number }
  | { type: 'reveal-triggered'; payload: any }
  | { type: 'host-response'; payload: any }
  | { type: 'request-state'; payload: any }

interface UseMQTTSyncOptions {
  roomId: string | null
  onMessage: (message: MQTTMessage) => void
  /** Called every time the MQTT connection is established and subscribed. Use for spectator announcements. */
  onConnect?: () => void
  enabled: boolean
  isHost?: boolean
}

// Usando broker público de HiveMQ para pruebas
const MQTT_BROKER = 'wss://broker.hivemq.com:8884/mqtt'

export function useMQTTSync({ roomId, onMessage, onConnect, enabled, isHost = false }: UseMQTTSyncOptions) {
  const clientRef = useRef<any>(null)
  const isConnectedRef = useRef(false)
  // Use refs so callbacks never trigger a reconnect
  const onMessageRef = useRef(onMessage)
  const onConnectRef = useRef(onConnect)
  useEffect(() => { onMessageRef.current = onMessage }, [onMessage])
  useEffect(() => { onConnectRef.current = onConnect }, [onConnect])

  const publish = useCallback((message: MQTTMessage) => {
    if (!clientRef.current || !isConnectedRef.current || !roomId) return
    const topic = `dark-stories/${roomId}`
    clientRef.current.publish(topic, JSON.stringify(message), { qos: 1, retain: false })
  }, [roomId])

  useEffect(() => {
    if (!enabled || !roomId || typeof window === 'undefined') {
      // Disconnect if disabled
      if (clientRef.current) {
        try {
          clientRef.current.end(true)
        } catch (e) {
          // Ignore
        }
        clientRef.current = null
        isConnectedRef.current = false
      }
      return
    }

    let mounted = true

    // Import MQTT dynamically for browser
    import('mqtt').then((mqttModule) => {
      if (!mounted || !roomId) return

      // Access connect function (could be default export or named)
      const mqtt = mqttModule.default || mqttModule
      const connectFn = mqtt.connect || mqtt
      
      // Connect to MQTT broker
      const client = connectFn(MQTT_BROKER, {
        clientId: `ds-${roomId.substring(0, 3)}-${Math.random().toString(36).substring(2, 6)}`,
        clean: true,
        reconnectPeriod: 5000,
        keepalive: 60,
      })

      clientRef.current = client

      client.on('connect', () => {
        if (!mounted) return
        console.log('✓ Connected to MQTT')
        isConnectedRef.current = true
        const topic = `dark-stories/${roomId}`
        
        client.subscribe(topic, { qos: 1 }, (err: any) => {
          if (err) {
            console.error('Subscribe failed:', err)
          } else {
            console.log(`✓ Subscribed to room ${roomId}`)
            // Notify caller — spectators use this to announce presence
            setTimeout(() => {
              onConnectRef.current?.()
            }, 300)
          }
        })
      })

      client.on('message', (_topic: string, payload: any) => {
        if (!mounted) return
        try {
          const message: MQTTMessage = JSON.parse(payload.toString())
          console.log('📨 MQTT message received:', message.type, message.payload?.phase || '')
          onMessageRef.current(message)
        } catch (error) {
          console.error('Parse error:', error)
        }
      })

      client.on('error', (error: any) => {
        console.error('MQTT error:', error.message || error)
      })

      client.on('offline', () => {
        isConnectedRef.current = false
      })

      client.on('close', () => {
        isConnectedRef.current = false
      })
    }).catch((error) => {
      console.error('Failed to load MQTT:', error)
    })

    return () => {
      mounted = false
      if (clientRef.current) {
        try {
          clientRef.current.end(true)
        } catch (e) {
          // Ignore cleanup errors
        }
        clientRef.current = null
        isConnectedRef.current = false
      }
    }
  }, [enabled, roomId, isHost]) // onMessage intentionally excluded — updated via ref

  return { publish, isConnected: isConnectedRef.current }
}
