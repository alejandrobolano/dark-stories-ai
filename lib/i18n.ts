export type Locale = 'en' | 'es'

const translations: Record<string, Record<Locale, string>> = {
  // Landing screen
  'landing.title': { en: 'Dark Stories', es: 'Historias Oscuras' },
  'landing.subtitle': { en: 'AI Live', es: 'IA en Vivo' },
  'landing.tagline': {
    en: 'A cinematic real-time multiplayer mystery game',
    es: 'Un juego de misterio multijugador cinematico en tiempo real',
  },
  'landing.namePlaceholder': { en: 'Enter your name...', es: 'Ingresa tu nombre...' },
  'landing.continue': { en: 'Continue', es: 'Continuar' },
  'landing.createRoom': { en: 'Create Room', es: 'Crear Sala' },
  'landing.back': { en: 'Back', es: 'Volver' },
  'landing.enterNameFirst': { en: 'Enter your name first', es: 'Ingresa tu nombre primero' },
  'landing.language': { en: 'Language', es: 'Idioma' },
  'landing.joinRoom': { en: 'Join Room', es: 'Unirse a Sala' },
  'landing.joinAsSpectator': { en: 'Join as Spectator', es: 'Unirse como Espectador' },
  'landing.joiningRoom': { en: 'Joining room', es: 'Uniendose a la sala' },
  'landing.enterCode': { en: 'Enter Room Code', es: 'Ingresar Código de Sala' },
  'landing.roomCodePlaceholder': { en: 'Room code (e.g. ABC123)', es: 'Código de sala (ej. ABC123)' },
  'landing.invalidCode': { en: 'Enter a valid 6-character code', es: 'Ingresa un código válido de 6 caracteres' },
  'howToPlay.button': { en: 'How to Play', es: 'Cómo Jugar' },
  'config.category': { en: 'Category', es: 'Categoria' },
  'config.difficulty': { en: 'Difficulty', es: 'Dificultad' },
  'config.timer': { en: 'Timer', es: 'Temporizador' },
  'config.ranked': { en: 'Ranked Mode', es: 'Modo Competitivo' },
  'config.rankedDesc': {
    en: 'ELO rating changes based on performance',
    es: 'El rating ELO cambia segun el rendimiento',
  },
  'config.minutes': { en: 'min', es: 'min' },
  'category.psychological': { en: 'Psychological', es: 'Psicologico' },
  'category.psychological.desc': {
    en: 'Mind games and psychological twists',
    es: 'Juegos mentales y giros psicologicos',
  },
  'category.crime': { en: 'Crime', es: 'Crimen' },
  'category.crime.desc': {
    en: 'Criminal mysteries and detective stories',
    es: 'Misterios criminales y relatos de detectives',
  },
  'category.paranormal': { en: 'Paranormal', es: 'Paranormal' },
  'category.paranormal.desc': {
    en: 'Supernatural events and unexplained phenomena',
    es: 'Eventos sobrenaturales y fenomenos inexplicables',
  },
  'category.absurd': { en: 'Absurd', es: 'Absurdo' },
  'category.absurd.desc': {
    en: 'Surreal and logic-defying puzzles',
    es: 'Puzzles surrealistas que desafian la logica',
  },
  'category.realistic': { en: 'Realistic', es: 'Realista' },
  'category.realistic.desc': {
    en: 'Grounded real-world scenarios',
    es: 'Escenarios realistas del mundo real',
  },
  'difficulty.easy': { en: 'Easy', es: 'Facil' },
  'difficulty.medium': { en: 'Medium', es: 'Medio' },
  'difficulty.hard': { en: 'Hard', es: 'Dificil' },
  'difficulty.nightmare': { en: 'Nightmare', es: 'Pesadilla' },
  'lobby.room': { en: 'Room', es: 'Sala' },
  'lobby.players': { en: 'Players', es: 'Jugadores' },
  'lobby.storyPreview': { en: 'Story Preview', es: 'Vista Previa de la Historia' },
  'lobby.generateStory': { en: 'Generate Story', es: 'Generar Historia' },
  'lobby.generatingStory': { en: 'Generating Story', es: 'Generando Historia' },
  'lobby.generateNewStory': { en: 'Generate New Story', es: 'Generar Nueva Historia' },
  'lobby.beginSession': { en: 'Begin Dark Session', es: 'Iniciar Sesion Oscura' },
  'lobby.leave': { en: 'Leave Room', es: 'Abandonar Sala' },
  'lobby.waitingHost': { en: 'Waiting for host to generate a story...', es: 'Esperando a que el anfitrion genere una historia...' },
  'lobby.shareRoom': { en: 'Share Room', es: 'Compartir Sala' },
  'lobby.linkCopied': { en: 'Link copied to clipboard!', es: 'Enlace copiado al portapapeles!' },
  'lobby.storyReady': { en: 'A dark story has been drawn from the archives.', es: 'Una historia oscura ha sido extraida de los archivos.' },
  'lobby.storyReadyAI': { en: 'The AI has woven a dark story for you.', es: 'La IA ha tejido una historia oscura para ti.' },
  'lobby.noStoryYet': { en: 'No story generated yet', es: 'Aun no se ha generado una historia' },
  'lobby.host': { en: 'Host', es: 'Anfitrion' },
  'lobby.spectator': { en: 'Spectator', es: 'Espectador' },
  'lobby.player': { en: 'Player', es: 'Jugador' },
  'lobby.connected': { en: 'Connected', es: 'Conectado' },
  'game.darkStory': { en: 'The Dark Story', es: 'La Historia Oscura' },
  'game.clues': { en: 'Clues', es: 'Pistas' },
  'game.revealClue': { en: 'Reveal Clue', es: 'Revelar Pista' },
  'game.revealSolution': { en: 'Reveal Solution', es: 'Revelar Solucion' },
  'game.sound': { en: 'Sound', es: 'Sonido' },
  'game.hurry': { en: 'HURRY', es: 'RAPIDO' },
  'game.discussion': { en: 'Discussion', es: 'Discusion' },
  'game.noMessages': { en: 'No messages yet. Start the discussion...', es: 'No hay mensajes aun. Inicia la discusion...' },
  'game.typePlaceholder': { en: 'Type your question or guess...', es: 'Escribe tu pregunta o adivinanza...' },
  'game.send': { en: 'Send', es: 'Enviar' },
  'game.allCluesRevealed': { en: 'All clues revealed', es: 'Todas las pistas reveladas' },
  'game.clueKeyword': { en: 'Clue', es: 'Pista' },
  'game.keywordRelevant': {
    en: 'The keyword "{keyword}" is relevant to the solution.',
    es: 'La palabra clave "{keyword}" es relevante para la solucion.',
  },
  'game.shareRoom': { en: 'Share', es: 'Compartir' },
  'game.hostRevealSolution': { en: 'View Solution (Host Only)', es: 'Ver Solución (Solo Host)' },
  'game.solution': { en: 'Solution', es: 'Solución' },
  'game.onlyYouSee': { en: 'Only you can see this', es: 'Solo tú puedes ver esto' },
  'host.yes': { en: 'Yes', es: 'Si' },
  'host.no': { en: 'No', es: 'No' },
  'host.irrelevant': { en: 'Irrelevant', es: 'Irrelevante' },
  'reveal.truthRevealed': { en: 'The Truth Revealed', es: 'La Verdad Revelada' },
  'reveal.solution': { en: 'SOLUTION', es: 'SOLUCION' },
  'reveal.theStory': { en: 'The Story', es: 'La Historia' },
  'reveal.theSolution': { en: 'The Solution', es: 'La Solucion' },
  'reveal.scoreboard': { en: 'Scoreboard', es: 'Tabla de Puntuaciones' },
  'reveal.points': { en: 'pts', es: 'pts' },
  'reveal.playAgain': { en: 'Play Again', es: 'Jugar de Nuevo' },
  'share.title': { en: 'Join my Dark Stories game!', es: 'Unete a mi partida de Historias Oscuras!' },
  'share.text': {
    en: 'Join as a spectator in Dark Stories - AI Live!',
    es: 'Unete como espectador en Historias Oscuras - IA en Vivo!',
  },
  'share.copied': { en: 'Link copied!', es: 'Enlace copiado!' },
}

export function t(key: string, locale: Locale, replacements?: Record<string, string>): string {
  const entry = translations[key]
  if (!entry) return key
  let text = entry[locale] ?? entry['en'] ?? key
  if (replacements) {
    for (const [k, v] of Object.entries(replacements)) {
      text = text.replace(`{${k}}`, v)
    }
  }
  return text
}
