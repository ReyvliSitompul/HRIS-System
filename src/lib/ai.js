// ── Anthropic API helper ──────────────────────────────────────────────────────
// All AI-powered features in the app funnel through this single function.
// The API key is injected automatically by the Claude artifact environment;
// no manual key setup is required when running inside claude.ai.
// If running standalone, set REACT_APP_ANTHROPIC_KEY in your .env file and
// pass it via the x-api-key header below.

export async function callAI(systemPrompt, userPrompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Uncomment the line below when running outside claude.ai:
      // "x-api-key": process.env.REACT_APP_ANTHROPIC_KEY,
    },
    body: JSON.stringify({
      model:      "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system:     systemPrompt,
      messages:   [{ role: "user", content: userPrompt }],
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Anthropic API error ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.content?.[0]?.text ?? "";
}
