import { generateText, Output } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { z } from 'zod'

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

const storySchema = z.object({
  backstory: z.string().describe('A short mysterious paragraph describing the situation (in English)'),
  solution: z.string().describe('The full hidden explanation of what really happened (in English)'),
  backstory_es: z.string().nullable().describe('Spanish translation of the backstory'),
  solution_es: z.string().nullable().describe('Spanish translation of the solution'),
  difficulty: z.string().describe('The difficulty level'),
  valid_clue_keywords: z.array(z.string()).describe('5 keywords relevant to the solution (in English)').length(5),
  valid_clue_keywords_es: z.array(z.string()).describe('Spanish translations of the 5 clue keywords').length(5),
  image_prompt: z.string().describe('A prompt for generating a black and white noir sketch'),
})

export async function POST(req: Request) {
  try {
    const { category, difficulty, locale } = await req.json()
    const isSpanish = locale === 'es'

    const { output } = await generateText({
      model: openai('gpt-4o-mini'),
      output: Output.object({ schema: storySchema }),
      messages: [
        {
          role: 'system',
          content: `You are a master storyteller specializing in lateral thinking puzzles (also known as "dark stories" or "situation puzzles"). Generate a compelling, mysterious story puzzle.

The story should be in the "${category}" category with "${difficulty}" difficulty.

Rules:
- The backstory should be 2-4 sentences, mysterious and intriguing
- The backstory MUST contain a situation that appears paradoxical, impossible, or illogical at first
- The backstory must not reveal the key mechanism of the mystery
- The solution should be a complete explanation that is surprising but logical
- The puzzle should require lateral thinking and yes/no questioning to discover the hidden explanation
- Provide exactly 5 clue keywords in English (valid_clue_keywords) and their Spanish translations (valid_clue_keywords_es)
- The image_prompt should describe a noir-style black and white sketch scene
- Make the puzzle clever, not gruesome
- The backstory should seem impossible or strange at first
- The solution should make perfect sense once revealed
- Difficulty affects how obscure the connection between backstory and solution is
- ALWAYS provide both English AND Spanish versions of backstory and solution
- backstory and solution are in English
- backstory_es and solution_es are the Spanish translations`,
        },
        {
          role: 'user',
          content: `Generate a ${difficulty} ${category} dark story puzzle.${isSpanish ? ' The player speaks Spanish, so make sure the Spanish translations are natural and fluent.' : ''} Return it as structured JSON.`,
        },
      ],
    })

    return Response.json({ story: output })
  } catch (error) {
    console.error('Story generation error:', error)
    return Response.json(
      { error: 'Failed to generate story' },
      { status: 500 }
    )
  }
}
