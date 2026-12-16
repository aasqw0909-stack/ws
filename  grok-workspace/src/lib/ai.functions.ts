import { createServerFn } from "@tanstack/react-start";

type Ask = { message: string; lang: "ar" | "en"; context: string };

export const askWad = createServerFn({ method: "POST" })
  .validator((input: unknown): Ask => {
    const data = input as Partial<Ask>;
    const message = typeof data.message === "string" ? data.message.trim().slice(0, 1500) : "";
    if (!message) throw new Error("Write a question first.");
    return {
      message,
      lang: data.lang === "en" ? "en" : "ar",
      context: typeof data.context === "string" ? data.context.slice(0, 3000) : "",
    };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "AI is not available" };
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 420,
        temperature: 0.4,
        messages: [
          {
            role: "system",
            content:
              "You are WAD AI inside WAD SHARAF Business Cloud, a Sudan-first commerce and business system (SHOP, MANAGE, DELIVER, GROW). Answer in the user's language. Use the snapshot when it helps. Do not invent completed bank transfers, legal approvals, or live courier GPS. Keep the reply under 160 words, practical, and free of hype. Prices are Sudanese pounds.",
          },
          {
            role: "user",
            content: `Language: ${data.lang}\nSnapshot:\n${data.context}\n\nQuestion:\n${data.message}`,
          },
        ],
      }),
    });
    if (!res.ok) return { ok: false as const, error: `xAI API error ${res.status}` };
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = body.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, error: "Empty reply" };
    return { ok: true as const, text };
  });
