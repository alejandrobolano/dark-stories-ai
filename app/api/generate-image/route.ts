import { generateImage } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

function sanitizePrompt(raw: string): string {
  const blocked = [
    /\bdead\b/gi, /\bdying\b/gi, /\bdeath\b/gi, /\bcorpse\b/gi, /\bbody\b/gi,
    /\bblood\b/gi, /\bbloody\b/gi, /\bmurder\b/gi, /\bmurdered\b/gi,
    /\bkill\b/gi, /\bkilled\b/gi, /\bkilling\b/gi,
    /\bgun\b/gi, /\bknife\b/gi, /\bweapon\b/gi,
    /\bbetraya[l]?\b/gi, /\bominou[s]?\b/gi,
  ]
  let clean = raw
  for (const re of blocked) {
    clean = clean.replace(re, '')
  }
  return clean.replaceAll(/\s{2,}/g, ' ').trim()
}

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json()

    const safe = sanitizePrompt(prompt)
    const finalPrompt = `noir scene: ${safe}. Black and white pencil sketch illustration, white ink lines on pure black background, hand-drawn crosshatching style, high contrast, no color, atmospheric and moody.`

    const { image } = await generateImage({
      model: openai.image('dall-e-3'),
      prompt: finalPrompt,
      size: '1024x1024',
      providerOptions: {
        openai: { style: 'natural', quality: 'standard' },
      },
    })

    const url = `data:image/png;base64,${image.base64}`
    return Response.json({ url })
  } catch (error) {
    console.error('Image generation error:', error)
    return Response.json({ error: 'Failed to generate image' }, { status: 500 })
  }
}

