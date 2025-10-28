function toGeminiContents(messages) {
  return messages.map(m => ({
    role: m.role === 'assistant' ? 'model' : (m.role === 'system' ? 'user' : m.role),
    parts: [{ text: m.content }],
  }))
}

export async function callGemini({ apiKey, model, messages }) {
  const mdl = model || process.env.DEFAULT_MODEL || 'gemini-1.5-flash'
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(mdl)}:generateContent?key=${apiKey}`
  const body = {
    contents: toGeminiContents(messages),
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Gemini error ${res.status}: ${text}`)
  }
  const json = await res.json()
  const reply = json.candidates?.[0]?.content?.parts?.[0]?.text ?? ''
  return { reply, raw: json }
}
