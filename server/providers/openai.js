export async function callOpenAI({ baseUrl, apiKey, model, messages }) {
  const url = `${baseUrl.replace(/\/$/, '')}/v1/chat/completions`
  const body = {
    model: model || process.env.DEFAULT_MODEL || 'gpt-4o-mini',
    messages,
    temperature: 0.7,
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`OpenAI-compatible error ${res.status}: ${text}`)
  }
  const json = await res.json()
  const reply = json.choices?.[0]?.message?.content ?? ''
  return { reply, raw: json }
}
