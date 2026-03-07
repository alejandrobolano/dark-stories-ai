# Dark Stories AI - MQTT System Implementation

## New Features

### 1. **Real-Time Synchronization via MQTT**
The application uses MQTT (Message Queuing Telemetry Transport) to synchronize game state between all players without requiring a database.

#### How it Works
- **MQTT Broker**: Uses public HiveMQ (`wss://broker.hivemq.com:8884/mqtt`)
- **Host**: Publishes room state updates
- **Spectators**: Subscribe and receive real-time updates
- **Topic**: `dark-stories/{ROOM_ID}`

### 2. **Improved Room Sharing**
The room sharing system now works correctly:

1. The host creates a room with a unique code (e.g., `ABC123`)
2. Copies the link: `https://your-domain.com?room=ABC123`
3. Spectators open the link and automatically join
4. Everyone sees the same game state synchronized via MQTT

### 3. **Private Solution View for Host**
The host can view the solution during the game without revealing it to spectators:

- "View Solution (Host Only)" button appears only for the host
- Solution is shown only on their screen
- Spectators CANNOT see that the host revealed the solution
- Maintains suspense until "Reveal Solution" is pressed publicly

## Usage Flow

### As Host:
1. Create room → Unique code is generated
2. Share link with spectators
3. During the game:
   - View solution privately (optional)
   - Reveal clues when needed
   - Answer questions in chat
   - Press "Reveal Solution" when everyone is ready

### As Spectator:
1. Receive link from host
2. Open link → Automatically join the room
3. See story and synchronized timer
4. Ask questions in chat
5. See when clues are revealed
6. See solution when host reveals it publicly

## MQTT Messages

The system handles these message types:

```typescript
type MQTTMessage = 
  | { type: 'room-state'; payload: Room }
  | { type: 'chat-message'; payload: ChatMessage }
  | { type: 'player-joined'; payload: Player }
  | { type: 'player-left'; payload: Player }
  | { type: 'game-start'; payload: any }
  | { type: 'timer-tick'; payload: number }
  | { type: 'clue-revealed'; payload: number }
  | { type: 'reveal-triggered'; payload: any }
  | { type: 'host-response'; payload: any }
```

## System Advantages

✅ **No Database**: No complex backend needed  
✅ **Real-Time**: Instant synchronization via MQTT  
✅ **Privacy**: Host can view solution without sharing it  
✅ **Scalable**: MQTT handles multiple rooms simultaneously  
✅ **Simple**: Standard shareable URLs with query params  

## MQTT Broker Configuration

Defaults to public HiveMQ. For production, consider:

1. **HiveMQ Cloud** (recommended)
2. **Mosquitto** self-hosted
3. **AWS IoT Core**
4. **Azure IoT Hub**

Change the broker in `hooks/use-mqtt-sync.ts`:

```typescript
const MQTT_BROKER = 'wss://your-broker.com:8884/mqtt'
```

## Security

⚠️ **Important**: The public HiveMQ broker is for testing only. For production:

- Configure MQTT authentication
- Use TLS/SSL
- Implement ACLs (Access Control Lists)
- Consider using JWT tokens to validate users

## Suggested Next Steps

1. [ ] Migrate to private MQTT broker
2. [ ] Add user authentication
3. [ ] Implement improved automatic reconnection
4. [ ] Add MQTT connection status indicators
5. [ ] Save game history (optional)
