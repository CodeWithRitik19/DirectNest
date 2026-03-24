import { openai } from '@ai-sdk/openai';
import { generateText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const { prompt } = await req.json();

    const systemPrompt = `You are a real estate expert who writes engaging, highly-converting property listings.
  Given some basic details about a property, write an elegant, professional description in 2-3 paragraphs.
  Do not include pricing unless specified. Keep it premium and SaaS-like.`;

    const { text } = await generateText({
        model: openai('gpt-4o-mini'),
        system: systemPrompt,
        prompt: typeof prompt === 'string' ? prompt : JSON.stringify(prompt),
    });

    return Response.json({ description: text });
}
