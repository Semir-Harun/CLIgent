import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { callOpenAI } from './providers/openai.js'
import { callGemini } from './providers/gemini.js'
import { appendMessage, getSession, getSessionState, updateSummary, updateProjectContext } from './memory.js'
import { estimateMessageTokens, estimateTokens } from './tokenizer.js'
import { summarizeProject } from './context.js'

const app = express()
const PORT = process.env.PORT || 8787
const MAX_CONTEXT_TOKENS = Number(process.env.MAX_CONTEXT_TOKENS || 4000)

app.use(cors({ origin: true }))
app.use(express.json({ limit: '2mb' }))

function normalizeMessages(messages = []) {
  // messages: [{ role: 'user'|'assistant'|'system', content: string }]
  return messages.filter(m => m && typeof m.content === 'string')
}

function buildSystemMessage(state) {
  const parts = []
  if (state.projectContext) parts.push(`Project Context:\n${state.projectContext}`)
  if (state.summary) parts.push(`Conversation Summary:\n${state.summary}`)
  return parts.length ? [{ role: 'system', content: parts.join('\n\n') }] : []
}

function naiveSummarize(messages) {
  // Simplistic extractive summary: take first/last few messages and compress
  const head = messages.slice(0, 2)
  const tail = messages.slice(-3)
  const body = [...head, { role: 'system', content: '...summary truncated...' }, ...tail]
  return body.map(m => `${m.role}: ${m.content.replace(/\s+/g, ' ').slice(0, 200)}`).join('\n')
}

function budgetMessages(systemMsgs, history, newUserMsg, maxTokens) {
  // Try to include system + as much history as possible under token budget
  let acc = [...systemMsgs]
  let tokens = estimateMessageTokens(acc)
  const hist = [...history]
  for (const m of hist) {
    const t = estimateTokens(m.content || '')
    if (tokens + t > maxTokens * 0.8) break
    acc.push(m)
    tokens += t
  }
  const remaining = Math.max(0, maxTokens - tokens)
  const newTokens = estimateTokens(newUserMsg.content || '')
  if (newTokens > remaining) {
    // not enough room; trim history further (drop from the middle)
    while (acc.length > systemMsgs.length + 1 && estimateTokens(newUserMsg.content) + estimateMessageTokens(acc) > maxTokens * 0.9) {
      acc.splice(systemMsgs.length + 1, 1)
    }
  }
  acc.push(newUserMsg)
  return acc
}

app.post('/api/chat', async (req, res) => {
  try {
    const { provider, model, messages: rawMessages, sessionId } = req.body || {}
    const messages = normalizeMessages(rawMessages)
    const sid = typeof sessionId === 'string' && sessionId.trim() ? sessionId.trim() : undefined

    const hasOpenAI = !!process.env.OPENAI_API_KEY
    const hasGemini = !!process.env.GEMINI_API_KEY

    // Build context-aware prompt
    const state = sid ? await getSessionState(sid) : { messages: [], summary: '', projectContext: '' }
    const systemMsgs = buildSystemMessage(state)
    const userMsg = messages[messages.length - 1]
    const history = messages.slice(0, -1)

    // Token budget and summarization
    let msgsForProvider = budgetMessages(systemMsgs, history, userMsg, MAX_CONTEXT_TOKENS)
    let totalTokens = estimateMessageTokens(msgsForProvider)
    if (totalTokens > MAX_CONTEXT_TOKENS * 0.95) {
      const summary = naiveSummarize([...state.messages, userMsg])
      if (sid) await updateSummary(sid, summary)
      const updatedSystem = buildSystemMessage({ ...state, summary })
      msgsForProvider = budgetMessages(updatedSystem, history, userMsg, MAX_CONTEXT_TOKENS)
    }

    let result
    if ((provider === 'openai' || (!provider && hasOpenAI)) && process.env.OPENAI_API_KEY) {
      result = await callOpenAI({
        baseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com',
        apiKey: process.env.OPENAI_API_KEY,
        model,
        messages: msgsForProvider,
      })
    } else if ((provider === 'gemini' || (!provider && hasGemini)) && process.env.GEMINI_API_KEY) {
      result = await callGemini({ apiKey: process.env.GEMINI_API_KEY, model, messages: msgsForProvider })
    } else {
      return res.status(400).json({ error: 'No provider configured. Set OPENAI_API_KEY/OPENAI_BASE_URL or GEMINI_API_KEY in .env.' })
    }

    // append memory
    if (sid) {
      await appendMessage(sid, { role: 'user', content: messages[messages.length - 1]?.content || '' })
      await appendMessage(sid, { role: 'assistant', content: result.reply })
    }

    res.json({ reply: result.reply, provider: provider || (hasOpenAI ? 'openai' : 'gemini') })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: String(err?.message || err) })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.get('/api/memory/:sessionId', async (req, res) => {
  try {
    const sid = req.params.sessionId
    const state = await getSessionState(sid)
    res.json({ sessionId: sid, ...state })
  } catch (e) {
    res.status(500).json({ error: String(e?.message || e) })
  }
})

app.post('/api/context/refresh', async (req, res) => {
  try {
    const { sessionId } = req.body || {}
    const sid = typeof sessionId === 'string' && sessionId.trim() ? sessionId.trim() : undefined
    const summary = await summarizeProject(process.cwd())
    if (sid) await updateProjectContext(sid, summary)
    res.json({ projectContext: summary })
  } catch (e) {
    res.status(500).json({ error: String(e?.message || e) })
  }
})

app.listen(PORT, () => {
  console.log(`CLIgent backend listening on http://localhost:${PORT}`)
})
