const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname !== "/chat" || request.method !== "POST") {
      return json({ error: "Not found. Use POST /chat." }, 404);
    }

    if (!env.GEMINI_API_KEY) {
      return json({ error: "GEMINI_API_KEY secret is missing." }, 500);
    }

    try {
      const body = await request.json();
      const message = typeof body.message === "string" ? body.message.trim() : "";
      if (!message) return json({ error: "Message is required." }, 400);
      if (message.length > 12000) return json({ error: "Message is too long." }, 413);

      const systemPrompt = [
        "You are HtmlXt AI, a helpful coding assistant.",
        "Help users create, explain, debug, and improve HTML, CSS, and JavaScript.",
        "When asked to build a web page, return complete runnable code in a single ```html code block.",
        "Explain briefly in the user's language. Never reveal API keys or secrets."
      ].join(" ");

      const apiResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: message }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 8192 }
          })
        }
      );

      const result = await apiResponse.json();
      if (!apiResponse.ok) {
        return json({ error: result.error?.message || "Gemini API request failed." }, apiResponse.status);
      }

      const reply = result.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("\n") || "";

      if (!reply) return json({ error: "Gemini returned an empty response." }, 502);
      return json({ reply });
    } catch (error) {
      return json({ error: error.message || "Unexpected server error." }, 500);
    }
  }
};
