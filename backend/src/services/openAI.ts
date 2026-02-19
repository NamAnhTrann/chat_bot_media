import OpenAI from "openai";

const openAI = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
});

export async function askLLM(prompt: string) {
  const completion = await openAI.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      { role: "system", content: "You are a helpful assistant." },
      { role: "user", content: prompt },
    ],
    temperature: 0.7
  });

  return completion.choices[0].message.content;
}
