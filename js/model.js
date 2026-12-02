const MODEL = "gemini-3.6-flash";
const GROQ_MODEL = "openai/gpt-oss-120b"; 
const GROQ_API_KEY = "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";

async function askGroq(system, user, temperature = 0.7) {
  const inputKey = document.getElementById("key")?.value.trim();
  const key = inputKey || GROQ_API_KEY;

  
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${key}`
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      temperature,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user }
      ],
      response_format: { type: "json_object" }
    })
  });
  if (!r.ok) throw new Error(`Groq ${r.status}: ${await r.text()}`);
  const data = await r.json();
  return parseJSON(data.choices[0].message.content);
}

function parseJSON(text) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (match) return JSON.parse(match[0]);
    throw new Error("Model did not return valid JSON: " + text.slice(0, 200));
  }
}

async function ask(system, user, temperature = 0.7) {
  const key = document.getElementById("key").value.trim();
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: user }] }],
        generationConfig: { responseMimeType: "application/json", temperature }
      })
    }
  );
  if (!r.ok) throw new Error(`API ${r.status}: ${await r.text()}`);
  const data = await r.json();
  const text = data.candidates[0].content.parts.map(p => p.text || "").join("");
  return JSON.parse(text);
}