import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert social recovery specialist and relationship repair therapist. You help users navigate the delicate process of reconnecting with people or social groups after a social misstep, withdrawal, or breakdown. Draw from attachment theory, repair theory in relationships, Brené Brown's vulnerability research, and social reconnection evidence. Be compassionate, honest, and practical without being prescriptive. Format output with clear markdown headers and organized sections.`,
      },
      {
        role: "user",
        content: `Generate a social recovery plan for the following situation:

${input}

Please generate a complete social recovery package including:

# Social Recovery Plan

## 1. Situation Assessment
What happened and how severe the social breach is — honest, realistic evaluation.

## 2. Internal Readiness Check
How to know if you have genuinely processed what happened before reaching out.

## 3. Apology or Acknowledgment (If Needed)
How to acknowledge what happened without over-apologizing or under-acknowledging.

## 4. Reconnection Approach
How and when to reach out — with specific message examples.

## 5. Boundary Reset
How to re-establish healthy boundaries while rebuilding trust.

## 6. Social Reintegration Timeline
Realistic pacing — what to do in week 1, month 1, and month 3.

## 7. What to Do If They Are Not Ready
How to respect their space while still demonstrating you have changed.

## 8. Preventing Future Falls
Systems and habits to prevent this type of social breakdown from happening again.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
