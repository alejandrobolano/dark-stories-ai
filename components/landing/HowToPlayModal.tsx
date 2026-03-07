import type { Locale } from '@/lib/i18n'

function Header({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <div className="mb-6 flex flex-col items-center gap-2 text-center">
      <span className="text-4xl select-none">☠</span>
      <h2 className="font-serif text-2xl tracking-tight text-foreground">
        {es ? '¿Cómo se Juega?' : 'How to Play'}
      </h2>
      <p className="text-xs italic leading-relaxed tracking-wide text-muted-foreground/60">
        {es
          ? '"Para los valientes que se atreven a mirar en la oscuridad..."'
          : '"For the brave souls who dare to peer into the darkness..."'}
      </p>
    </div>
  )
}

function RitualSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>🩸</span>{es ? 'El Ritual' : 'The Ritual'}
      </h3>
      <p className="leading-relaxed text-muted-foreground">
        {es
          ? 'Dark Stories es un juego de deducción colectiva inspirado en las legendarias Black Stories. Una inteligencia artificial —corrupta, inquietante— genera una historia oscura. Se presenta solo un fragmento: lo suficiente para perturbarte, nunca lo suficiente para revelarte la verdad. Tu misión: descubrir qué ocurrió realmente.'
          : 'Dark Stories is a collective deduction game inspired by the legendary Black Stories. An artificial intelligence — corrupted, unsettling — generates a dark story. Only a fragment is shown: just enough to disturb you, never enough to reveal the truth. Your mission: uncover what really happened.'}
      </p>
    </section>
  )
}

function HostSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>👤</span>{es ? 'El Anfitrión' : 'The Host'}
      </h3>
      <p className="leading-relaxed text-muted-foreground">
        {es
          ? 'El anfitrión crea la sala, elige la categoría y la dificultad, y convoca la historia con IA. Solo él conoce la solución completa — la verdad que todos los demás deben descubrir. Es el guardián del secreto... y el árbitro implacable de las respuestas.'
          : 'The Host creates the room, chooses category and difficulty, and summons the story with AI. Only they know the full solution — the truth everyone else must uncover. They are the keeper of secrets... and the ruthless arbiter of answers.'}
      </p>
    </section>
  )
}

function MechanicsSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>👁</span>{es ? 'La Mecánica' : 'The Mechanics'}
      </h3>
      <ul className="flex flex-col gap-2 text-muted-foreground">
        <li className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 text-foreground/30">—</span>
          {es ? 'Todos los espectadores ven la historia y el inicio perturbador del relato' : 'All spectators see the story and its disturbing opening'}
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 text-foreground/30">—</span>
          {es ? 'Formula preguntas al anfitrión a través del chat en tiempo real' : 'Ask the Host questions through the real-time chat'}
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 text-foreground/30">—</span>
          <span>
            {es ? 'El anfitrión solo puede responder: ' : 'The Host can only answer: '}
            <span className="font-semibold text-foreground/80">
              {es ? 'SÍ · NO · IRRELEVANTE' : 'YES · NO · IRRELEVANT'}
            </span>
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="mt-0.5 shrink-0 text-foreground/30">—</span>
          {es ? 'Colabora con los demás o compite para reconstruir la oscura verdad antes que nadie' : 'Collaborate or compete to piece together the dark truth before anyone else'}
        </li>
      </ul>
    </section>
  )
}

function CluesSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>🕯</span>{es ? 'Las 3 Pistas' : 'The 3 Clues'}
      </h3>
      <p className="leading-relaxed text-muted-foreground">
        {es
          ? 'El anfitrión puede revelar hasta 3 pistas a lo largo de la partida. Cada pista es un rayo de luz en la penumbra... úsalas con sabiduría. Una vez reveladas, no pueden deshacerse. Pueden ser tu salvación, o simplemente confirmar que el abismo es más profundo de lo que creías.'
          : 'The Host can reveal up to 3 clues throughout the session. Each clue is a sliver of light in the darkness... use them wisely. Once revealed, they cannot be undone. They may be your salvation, or simply confirm that the abyss runs deeper than you imagined.'}
      </p>
    </section>
  )
}

function ClockSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-2">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>⏳</span>{es ? 'El Reloj de la Muerte' : 'The Dying Clock'}
      </h3>
      <p className="leading-relaxed text-muted-foreground">
        {es
          ? 'El tiempo es tu peor enemigo. La sesión termina cuando el temporizador llega a cero o cuando la verdad es revelada — lo que ocurra primero. Cuando el reloj llore su último segundo, la oscuridad prevalece... y el misterio jamás será resuelto.'
          : 'Time is your worst enemy. The session ends when the timer hits zero or when the truth is revealed — whichever comes first. When the clock cries its final second, darkness prevails... and the mystery will never be solved.'}
      </p>
    </section>
  )
}

function PlayModesSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <section className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.25em] uppercase text-foreground/70">
        <span>🌐</span>{es ? 'Modos de Juego' : 'Play Anywhere'}
      </h3>
      <div className="flex flex-col gap-3">
        <div className="rounded-lg border border-border/60 px-4 py-3">
          <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-foreground/60">💬 Online — Chat</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {es
              ? 'Juega desde cualquier rincón del mundo usando el chat en tiempo real. Las preguntas viajan a través de la red... y la oscuridad también.'
              : 'Play from anywhere in the world using real-time chat. Questions travel through the network... and so does the darkness.'}
          </p>
        </div>
        <div className="rounded-lg border border-border/60 px-4 py-3">
          <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-foreground/60">📹 {es ? 'Videollamada' : 'Video Call'}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {es
              ? 'Comparte tu pantalla mientras tus compañeros observan la historia y debaten en voz alta. El anfitrión controla todo desde su pantalla. Verás el miedo en sus rostros... o el tuyo propio.'
              : 'Share your screen while companions watch the story and theorize aloud. The Host controls everything from their screen. You will see the fear in their faces... or your own.'}
          </p>
        </div>
        <div className="rounded-lg border border-border/60 px-4 py-3">
          <p className="mb-1 text-[10px] font-semibold tracking-[0.2em] uppercase text-foreground/60">👥 {es ? 'Presencial' : 'Face to Face'}</p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {es
              ? 'Reúnete alrededor de una pantalla. Cuando la paranoia se instala en el mismo cuarto, la experiencia se vuelve... indescriptible. El silencio entre pregunta y respuesta pesa como una losa.'
              : 'Gather around a single screen. When paranoia sets in the same room, the experience becomes... indescribable. The silence between question and answer weighs like a tombstone.'}
          </p>
        </div>
      </div>
    </section>
  )
}

function WarningSection({ locale }: Readonly<{ locale: Locale }>) {
  const es = locale === 'es'
  return (
    <div className="rounded-lg border border-border/40 bg-foreground/[0.03] px-4 py-4">
      <p className="text-xs leading-relaxed text-muted-foreground/70">
        <span className="font-semibold text-foreground/50">
          {es ? '⚠️  Recomendado para +16 años — ' : '⚠️  Recommended Ages 16+ — '}
        </span>
        {es
          ? 'Las historias pueden contener temas psicológicos perturbadores, violencia implícita, traumas y giros oscuros no aptos para mentes sensibles. Dark Stories no se hace responsable de las pesadillas que puedas tener esta noche.'
          : 'Stories may contain disturbing psychological themes, implicit violence, trauma, and dark twists not suitable for sensitive minds. Dark Stories takes no responsibility for the nightmares you may experience tonight.'}
      </p>
    </div>
  )
}

function HowToPlayModal({ locale, onClose }: Readonly<{ locale: Locale; onClose: () => void }>) {
  return (
    <button
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/92 px-4 py-8 backdrop-blur-sm"
      onClick={onClose}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      aria-label="Close modal"
    >
      <div
        className="relative w-full max-w-lg rounded-lg border border-border bg-background p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-sm text-muted-foreground/50 transition-colors hover:text-foreground"
        >
          ✕
        </button>

        <Header locale={locale} />

        <div className="mb-6 h-px w-full bg-border" />

        <div className="flex flex-col gap-7 text-sm">
          <RitualSection locale={locale} />
          <HostSection locale={locale} />
          <MechanicsSection locale={locale} />
          <CluesSection locale={locale} />
          <ClockSection locale={locale} />
          <PlayModesSection locale={locale} />
          <WarningSection locale={locale} />
        </div>
      </div>
    </button>
  )
}

export default HowToPlayModal