# 🖤 Dark Stories AI

> **For the brave souls who dare to peer into the darkness...**

A terrifying collective deduction game powered by AI, where mystery meets psychological horror. Dark Stories generates dark, twisted narratives, and your group must uncover the truth through questions and deduction—playing in real-time with MQTT synchronization.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square)
![MQTT](https://img.shields.io/badge/MQTT-Real--time-green?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-important?style=flat-square)

---

## ✨ Features

### 🤖 AI-Powered Stories
- **OpenAI Integration**: GPT-powered story generation with custom horror themes
- **Multiple Categories**: Psychological, Supernatural, Mystery, Drama
- **Difficulty Levels**: Easy, Medium, Hard, Nightmare
- **Unique Narratives**: Every game generates a completely new dark story

### 🌐 Real-Time Multiplayer
- **MQTT Synchronization**: Instant sync across all players without database
- **No Server Backend**: Pure peer-to-peer communication via MQTT
- **Scalable Rooms**: Multiple simultaneous games with room codes
- **Live Chat**: Real-time communication between host and spectators

### 👤 Host Controls
- **Private Solution Viewing**: See the answer without revealing it to spectators
- **Clue System**: Reveal up to 3 strategic clues throughout the game
- **Story Generation**: Customize story parameters before playing
- **Response Management**: Answer player questions with YES/NO/IRRELEVANT

### 🎮 Multiple Play Modes
- **Online Chat**: Connect from anywhere globally
- **Video Call**: Share your screen and theorize together
- **Face to Face**: Gather around one screen for maximum paranoia

### 🌍 Multilingual
- **English & Spanish**: Full i18n support with seamless switching
- **Regional Settings**: Customized UI based on locale preferences

### 🎨 Atmospheric Design
- **Dark UI**: Carefully crafted dark theme for immersion
- **Fog Effects**: Animated background for ambient horror
- **Cursor Trail**: Interactive ephemeral visual effects
- **Responsive**: Plays on desktop, tablet, and mobile

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ (or compatible)
- **pnpm** (or npm/yarn)
- **OpenAI API Key** (for story generation)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/dark-stories-ai.git
cd dark-stories-ai

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your OpenAI API key
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# OpenAI API Configuration
NEXT_PUBLIC_OPENAI_API_KEY=sk-your-key-here
```

### Development

```bash
# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linting
pnpm lint
```

The app will be available at `http://localhost:3000`

---

## 🎮 How to Play

### As the Host
1. **Create a Room** → Generate a unique room code
2. **Configure Game** → Choose category and difficulty
3. **Generate Story** → Let AI create your dark narrative
4. **Share Link** → Send `?room=CODE` to spectators
5. **Answer Questions** → Respond YES/NO/IRRELEVANT to player questions
6. **Manage Clues** → Reveal strategic clues when appropriate
7. **Reveal Solution** → End the game and reveal the truth

### As a Spectator
1. **Receive Link** → Get the room code from host
2. **Join Game** → Auto-join by opening the link
3. **See Story** → Read the mysterious opening
4. **Ask Questions** → Query the host via real-time chat
5. **Deduce Truth** → Piece together the mystery with other players
6. **Against Time** → Beat the clock before time runs out

**For detailed game rules, see [GAME_RULES.md](GAME_RULES.md)**

---

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom fonts
- **UI Components**: Radix UI (headless)
- **Real-Time**: MQTT with Paho JavaScript
- **AI**: OpenAI API (GPT-4)
- **State Management**: Zustand
- **Forms**: React Hook Form

### Project Structure

```
dark-stories-ai/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── generate-story/
│   │   └── generate-image/
│   ├── [locale]/          # Locale routing
│   └── page.tsx           # Root page
├── components/            # React components
│   ├── landing/           # Landing page components
│   ├── ui/                # Reusable UI components (Radix based)
│   └── *.tsx              # Game-specific components
├── hooks/                 # Custom React hooks
│   ├── use-mqtt-sync.ts  # MQTT synchronization
│   ├── use-mobile.ts     # Mobile detection
│   └── use-sound-engine.ts # Audio effects
├── lib/                  # Utility functions
│   ├── store.ts          # Zustand store
│   ├── i18n.ts           # i18n configuration
│   ├── utils.ts          # Helper functions
│   └── domain.ts         # Domain models
├── messages/            # i18n message files
└── styles/             # Global styles
```

---

## 🔌 MQTT Integration

The application uses MQTT for real-time synchronization. **For detailed information, see [MQTT-README.md](MQTT-README.md)**.

### Key Features
- **Public Broker**: HiveMQ for development (can be customized)
- **Room Topics**: `dark-stories/{ROOM_ID}`
- **Zero Database**: All state synchronized via MQTT
- **Auto-Recovery**: Automatic reconnection handling

### Message Types
- `room-state`: Current game state
- `chat-message`: Player/host messages
- `player-joined/left`: Player events
- `game-start`: Game initialization
- `timer-tick`: Time updates
- `clue-revealed`: Clue notifications
- `reveal-triggered`: Solution reveal event

---

## 🛡️ Security

### Development
- Public MQTT broker is used for testing only
- API keys are processed server-side

### Production Recommendations
- ✅ Migrate to private MQTT broker (HiveMQ Cloud, Mosquitto)
- ✅ Enable authentication and TLS/SSL
- ✅ Implement access control lists (ACLs)
- ✅ Use JWT tokens for user validation
- ✅ Rate limit API endpoints
- ✅ Validate all user inputs

---

## ⚠️ Content Advisory

**Recommended for ages 16+**

Dark Stories may contain:
- Disturbing psychological themes
- Implicit violence and trauma
- Dark narrative twists
- Content not suitable for sensitive audiences

Dark Stories takes no responsibility for the nightmares you may experience.

---

## 🛠️ Development

### Available Scripts

```bash
pnpm dev        # Start dev server (http://localhost:3000)
pnpm build      # Build for production
pnpm start      # Start production server
pnpm lint       # Run ESLint
```

### Adding New Languages

1. Add new locale file to `messages/`
2. Update `lib/i18n.ts` with new locale configuration
3. Use locale parameter in URLs: `?locale=fr`

### Customizing MQTT Broker

Edit `hooks/use-mqtt-sync.ts`:

```typescript
const MQTT_BROKER = 'wss://your-broker.com:8884/mqtt'
```

---

## 📦 Dependencies

### Core
- `next`: Framework
- `react`: UI library
- `zustand`: State management
- `react-hook-form`: Form handling

### Real-Time
- `mqtt`: MQTT client library
- `paho-mqtt`: Alternative MQTT client

### UI
- `@radix-ui/*`: Headless components
- `tailwindcss`: Styling
- `lucide-react`: Icons

### AI
- `@ai-sdk/openai`: OpenAI wrapper
- `ai`: Vercel AI SDK

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🎭 Inspiration

Dark Stories is inspired by the classic **Black Stories** card game—a game of deduction where players must uncover the dark truth behind mysterious scenarios. This AI-powered version adds unlimited possibilities and real-time multiplayer coordination.

---

## 📞 Support

- 📖 Read [GAME_RULES.md](GAME_RULES.md) for complete game documentation
- 🔧 Check [MQTT-README.md](MQTT-README.md) for MQTT setup and troubleshooting
- 🐛 Report issues on GitHub

---

## 🌙 Made with ☠ by the Dark Stories Team

*In the darkness, truth is the scariest thing of all.*
