# 🎮 Dark Stories - Complete Game Rules

> **For the brave souls who dare to peer into the darkness...**
>  *"The silence between question and answer weighs like a tombstone."*

---

## 📋 Table of Contents

1. [The Ritual](#-the-ritual)
2. [The Host](#-the-host)
3. [The Mechanics](#-the-mechanics)
4. [The Three Clues](#-the-three-clues)
5. [The Dying Clock](#-the-dying-clock)
6. [Play Anywhere](#-play-anywhere)
7. [Winning & Losing](#-winning--losing)
8. [Content Advisory](#-content-advisory)

---

## 🩸 The Ritual

**Dark Stories** is a collective deduction game inspired by the legendary *Black Stories*. An artificial intelligence—corrupted, unsettling—generates a dark story. Only a fragment is shown: just enough to disturb you, never enough to reveal the truth.

Your mission: **uncover what really happened.**

### The Setup
1. A **host** creates a game room with a unique code
2. The host chooses a **category** and **difficulty level**
3. An AI generates a twisted, dark narrative
4. Only the host knows the complete solution
5. Spectators must deduce the truth through questions and logical reasoning

### The Core Concept
You are presented with a mysterious and disturbing scenario. The answer exists, but it will challenge your assumptions, twist your expectations, and test your logical deduction skills. The truth is rarely what you first imagine.

---

## 👤 The Host

The host is the keeper of truth and the arbiter of fate:

### Host Responsibilities
- **Creates the room** with a unique code
- **Chooses category and difficulty** for the story
- **Generates the story** using AI
- **Knows the complete solution**—the truth everyone else must uncover
- **Answers all questions** from spectators
- **Manages and reveals clues** strategically
- **Acts as judge** on the validity of deductions

### Host Advantages
- Can **view the solution privately** without revealing it to spectators
- Has complete control over **when and how clues are revealed**
- Can use **the dying clock to their advantage** by managing time
- Can provide **context and hints** in the chat

### Host Restrictions
- **Cannot reveal the solution early** (except when intentionally ending the game)
- **Can only answer YES, NO, or IRRELEVANT** to questions (no elaboration)
- **Must be fair** in responses and not mislead intentionally
- **Cannot ignore questions** from spectators

---

## 👁️ The Mechanics

### Basic Gameplay Loop

```
1. Story Presented → 2. Questions Asked → 3. Answers Given → 4. Deduction → 5. Repeat
```

### Turn Structure

**Spectators:**
- All spectators see the story and its disturbing opening
- Formulate questions for the host in the real-time chat
- Everyone can ask questions simultaneously

**Host:**
- Receives all questions in the chat
- Responds to each question with one of three answers:
  - **YES** ✓ — The question/statement is true
  - **NO** ✗ — The question/statement is false
  - **IRRELEVANT** ⚪ — The question doesn't apply to the story

**Spectators (Again):**
- Collaborate or compete to reconstruct the story
- Share theories and build upon answers
- Ask follow-up questions to narrow down possibilities

### Question Strategy

**Effective questions are typically:**
- **Yes/No answers** (not open-ended)
- **Specific and focused** (targeting one concept)
- **Building on previous answers** (cumulative deduction)
- **Logical progressions** (ruling out possibilities)

**Ineffective questions:**
- ❌ Too vague ("Is something wrong?")
- ❌ Multiple questions at once
- ❌ Requiring explanations (host can't provide them)
- ❌ Already answered questions

### Example Question Sequence

```
Q: Was the person alive at the start? → A: YES
Q: Did they die before the story began? → A: YES
Q: Was it an accident? → A: NO
Q: Was it intentional? → A: YES
Q: Did the person know the other person? → A: YES
→ [Collective realization: This is a murder mystery!]
```

---

## 🕯️ The Three Clues

The host can reveal **up to 3 clues** throughout the game session.

### Clue System Rules
- **One button per clue**: Three separate "Reveal Clue" buttons
- **Available from the start**: All three can be revealed at any time
- **No returns**: Once revealed, clues cannot be retracted
- **Public information**: All spectators see revealed clues simultaneously
- **Strategic timing**: Clues can be used early, saved for the end, or rationed

### Clue Strategy

**Using Clues Wisely:**
- 🎯 Reveal a clue when players are stuck
- 🎯 Use clues to confirm theories or redirect focus
- 🎯 Save clues for the final moments if needed
- 🎯 Each clue should move the mystery toward solution

**A Clue Should:**
- Provide meaningful information (not obvious or useless)
- Be a "ray of light in the darkness"
- Help narrow down possibilities
- Move the game toward eventual resolution

**Clues Might Be:**
- Character details or relationships
- Historical context or setting
- Cause and effect sequences
- Warnings or hints about assumptions

---

## ⏳ The Dying Clock

Time is your worst enemy.

### Timer Rules
- **Session length**: Configurable at game creation (typically 5-15 minutes)
- **Real-time countdown**: Displays for all players
- **Game end trigger**: Session ends when timer reaches **zero**
- **Automatic loss**: If time runs out before revealing the solution, spectators **lose**
- **Victory condition**: If the truth is revealed before the clock dies, spectators **win**

### Winning Race Against Time

```
Timer Runs Out → Darkness Prevails → Solution Remains a Mystery
OR
Truth Revealed → Light Breaks Through → Victory Achieved
```

### Time Management Tips

**For Spectators:**
- ⏱️ Don't waste questions on obvious deductions
- ⏱️ Ask strategic questions that eliminate multiple possibilities
- ⏱️ Stay focused—paranoia can waste precious time
- ⏱️ Build on each other's theories—brainstorm quickly

**For Hosts:**
- ⏱️ Keep pace with the game—don't delay responses
- ⏱️ Reveal clues strategically before time runs out
- ⏱️ Monitor player progress—step in if needed
- ⏱️ Control the difficulty through information management

---

## 🌐 Play Anywhere

Dark Stories adapts to your preferred playing style.

### 💬 Online — Chat Mode

**How It Works:**
- Players join from anywhere in the world
- Real-time chat for questions and answers
- Asynchronous but synchronized via MQTT
- Questions travel through the network, as does the darkness

**Best For:**
- ✅ Remote friends and family
- ✅ Global communities
- ✅ Flexible scheduling
- ✅ Solo spectators joining from separate locations

**Atmosphere:**
- Pure text-based deduction
- Focus on dialog and logic
- No visual distractions
- Deep immersion through imagination

---

### 📹 Video Call Mode

**How It Works:**
- Host shares their screen via Zoom, Discord, Teams, etc.
- Spectators watch the host's game interface
- Chat happens via video call or in-game text
- The host controls everything on their screen

**Best For:**
- ✅ Remote groups (5-20 people)
- ✅ Voice conversations and theories
- ✅ Real-time discussion and debate
- ✅ Combining text chat with verbal communication

**Atmosphere:**
- Hybrid text and voice
- Visible reactions and theories debated aloud
- The thrill of hearing others' panic
- Social deduction becomes team-based investigation

---

### 👥 Face to Face Mode

**How It Works:**
- Everyone gathers around one screen
- Host sits at the device controlling the game
- Spectators view together and discuss
- Real paranoia when paranoia sets in the same room

**Best For:**
- ✅ In-person game nights
- ✅ Small to medium groups (3-8 people)
- ✅ Maximum atmospheric immersion
- ✅ Reading faces and reactions directly

**Atmosphere:**
- The silence between question and answer weighs like a tombstone
- Visible fear and confusion on players' faces
- Spontaneous collaboration and conflict
- The experience becomes indescribable—darker, more immersive

---

## 🏆 Winning & Losing

### Victory Conditions

**Spectators Win When:**
✅ The correct solution is deduced and revealed before the timer reaches zero

### Defeat Conditions

**Spectators Lose When:**
❌ The timer reaches zero before discovering the truth  
❌ The host confirms that an incorrect solution has been suggested

### Success Metrics

- **Time Remaining**: How much time was left (faster = more impressive)
- **Questions Asked**: How efficient were the deductions?
- **Clues Used**: Did the host need to reveal many clues or few?
- **Team Dynamics**: Did spectators work well together or separately?

### Point System (Optional House Rules)

Groups can implement scoring:
- **+10 points** for solving the mystery
- **+1 point** per remaining second (max +900 for 15-min timer)
- **-1 point** per clue revealed
- **Bonus**: Special achievements (first question was genius, etc.)

---

## 🌙 Content Advisory

### ⚠️ Recommended for Ages 16+

Dark Stories may contain:
- 🖤 **Disturbing psychological themes**
- 🖤 **Implicit violence and trauma**
- 🖤 **Dark narrative twists**
- 🖤 **Content not suitable for sensitive audiences**

### Mature Themes May Include
- Death and mortality
- Murder and violence (not explicit)
- Psychological horror and paranoia
- Moral dilemmas and ethical darkness
- Suicide ideation or self-harm (as plot elements)
- Betrayal and deception
- Unexplained disappearances
- Body horror (suggested, not explicit)

### Parental Guidance
- Stories are **conceptually dark** but not graphically violent
- Focus is on psychological mystery, not gore
- Narrative twists are the main source of discomfort
- Host could choose to avoid particularly disturbing stories

**Dark Stories takes no responsibility for the nightmares you may experience tonight.**

---

## 📜 Quick Reference Card

| Aspect | Rule |
|--------|------|
| **Players** | 1 Host + 2+ Spectators |
| **Duration** | 5-15 minutes per game |
| **Clues** | Maximum 3 per game |
| **Host Answers** | YES / NO / IRRELEVANT only |
| **Winning** | Reveal truth before timer ends |
| **Losing** | Timer reaches zero |
| **Chat** | Real-time for all players |
| **Pause** | Not allowed (time keeps running) |
| **Multiple Games** | Rotate host between rounds |
| **Solo Play** | Not recommended (needs collective deduction) |

---

## 🎭 Pro Tips

### For New Hosts
1. Know your story completely before starting
2. Be fair in your YES/NO/IRRELEVANT answers
3. Don't overthink—answer quickly
4. Save clues for when players are stuck
5. Use the timer as a tool—don't rush

### For New Spectators
1. Listen to other players' theories
2. Build on previous answers—don't repeat questions
3. Think logically—paranoia is fun but unproductive
4. Ask clarifying questions
5. Time is limited—be decisive

### For Maximum Horror
1. Play face-to-face in a dark room
2. Use atmospheric music or ambient sounds
3. Take breaks between games to recover
4. Create custom stories with personal themes
5. Play late at night when inhibitions are lower

---

## 🌍 Translations

This document is available in:
- 🇬🇧 [English (you are here)](GAME_RULES.md)
- 🇪🇸 [Spanish](GAME_RULES.es.md) *(coming soon)*

---

**Ready to face the darkness? Create your first game room and let the truth consume you.**

*The clock is ticking. The mystery awaits. Do you dare to solve it?*

☠️ **Dark Stories AI** ☠️
