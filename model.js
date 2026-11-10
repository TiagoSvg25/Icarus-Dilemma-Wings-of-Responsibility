
const MODEL = "gemini-3.6-flash";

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