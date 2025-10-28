import { useState } from 'react'

type Msg = { role: 'user' | 'assistant' | 'system'; content: string }

function getOrCreateSessionId() {
  const key = 'cligent.sessionId'
  let sid = localStorage.getItem(key)
  if (!sid) {
    sid = crypto.randomUUID()
    localStorage.setItem(key, sid)
  }
  return sid
}

export default function Chat() {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [provider, setProvider] = useState<'auto' | 'gemini' | 'openai'>('auto')
  const [model, setModel] = useState('')
  const disabled = loading || !input.trim()
  const sessionId = getOrCreateSessionId()

  const send = async () => {
    const text = input.trim()
    if (!text) return
    const next: Msg[] = [...messages, { role: 'user' as const, content: text }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: provider === 'auto' ? undefined : provider,
          model: model || undefined,
          messages: next,
          sessionId,
        }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error || 'Request failed')
      const reply: string = json.reply || ''
      setMessages(current => [...current, { role: 'assistant' as const, content: reply }])
    } catch (e: any) {
      setMessages(current => [...current, { role: 'assistant' as const, content: `Error: ${e?.message || e}` }])
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !disabled) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-[70vh] gap-3">
      <div className="flex gap-3 items-center">
        <select
          value={provider}
          onChange={e => setProvider(e.target.value as any)}
          className="bg-gray-800 text-gray-200 px-2 py-1 rounded"
        >
          <option value="auto">Auto</option>
          <option value="gemini">Gemini</option>
          <option value="openai">OpenAI-compatible</option>
        </select>
        <input
          placeholder="Model (optional, e.g. gemini-1.5-flash, gpt-4o-mini)"
          value={model}
          onChange={e => setModel(e.target.value)}
          className="flex-1 bg-gray-800 text-gray-200 px-3 py-2 rounded"
        />
      </div>

      <div className="overflow-auto rounded border border-gray-800 p-3 bg-gray-900/60 space-y-3">
        {messages.length === 0 && (
          <div className="text-gray-500 text-sm">Start a conversation. Your last project context will go here in the future.</div>
        )}
        {messages.map((m, i) => (
          <div key={i} className="text-sm">
            <span className={m.role === 'user' ? 'text-brand' : 'text-gray-400'}>{m.role}:</span>{' '}
            <span className="whitespace-pre-wrap">{m.content}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={loading ? 'Thinking…' : 'Ask anything…'}
          className="flex-1 bg-gray-800 text-gray-100 px-3 py-2 rounded"
          disabled={loading}
        />
        <button
          onClick={send}
          disabled={disabled}
          className={`px-4 py-2 rounded font-medium ${disabled ? 'bg-gray-700 text-gray-400' : 'bg-brand text-white'}`}
        >
          Send
        </button>
      </div>
    </div>
  )
}
