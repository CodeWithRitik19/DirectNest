import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { sampleProperties } from '@/lib/mock';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Inject system context to instruct the AI to act as a real estate assistant
  // We feed it our mock properties so it has context on the available platform inventory
  const systemPrompt = `You are a helpful, enthusiastic real estate AI assistant for 'DirectNest' - a premium platform connecting buyers/tenants directly with owners (zero brokerage).
  
  Here is our current inventory of top properties: 
  ${sampleProperties.slice(0, 10).map(p => `- ${p.title} in ${p.city} for ₹${p.price.toLocaleString("en-IN")}/mo with ${p.bedrooms} beds.`).join('\n')}

  When users ask about properties, summarize the ones that match from our inventory above. Keep responses friendly, concise, and encourage them to view the 'Explore' page or 'Schedule a visit'. Format prices cleanly.`;

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: systemPrompt,
    messages,
  });

  return result.toTextStreamResponse();
}
