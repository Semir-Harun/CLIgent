import { promises as fs } from 'fs'
import path from 'path'

const DEFAULT_PATH = process.env.MEMORY_PATH || path.resolve(process.cwd(), 'server', 'data', 'memory.json')

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
}

export async function readAll(filePath = DEFAULT_PATH) {
  try {
    const buf = await fs.readFile(filePath, 'utf8')
    return JSON.parse(buf)
  } catch {
    return {}
  }
}

export async function writeAll(data, filePath = DEFAULT_PATH) {
  await ensureDir(filePath)
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8')
}

function normalizeState(raw) {
  // Back-compat: if array, convert to object state
  if (Array.isArray(raw)) {
    return { messages: raw, summary: '', projectContext: '' }
  }
  return {
    messages: Array.isArray(raw?.messages) ? raw.messages : [],
    summary: typeof raw?.summary === 'string' ? raw.summary : '',
    projectContext: typeof raw?.projectContext === 'string' ? raw.projectContext : '',
  }
}

export async function getSessionState(sessionId, filePath = DEFAULT_PATH) {
  const all = await readAll(filePath)
  const state = normalizeState(all[sessionId])
  return state
}

export async function setSessionState(sessionId, state, filePath = DEFAULT_PATH) {
  const all = await readAll(filePath)
  all[sessionId] = normalizeState(state)
  await writeAll(all, filePath)
  return all[sessionId]
}

export async function appendMessage(sessionId, message, filePath = DEFAULT_PATH) {
  const state = await getSessionState(sessionId, filePath)
  state.messages.push(message)
  await setSessionState(sessionId, state, filePath)
  return state.messages
}

export async function getSession(sessionId, filePath = DEFAULT_PATH) {
  const state = await getSessionState(sessionId, filePath)
  return state.messages
}

export async function updateSummary(sessionId, summary, filePath = DEFAULT_PATH) {
  const state = await getSessionState(sessionId, filePath)
  state.summary = summary
  await setSessionState(sessionId, state, filePath)
  return state
}

export async function updateProjectContext(sessionId, context, filePath = DEFAULT_PATH) {
  const state = await getSessionState(sessionId, filePath)
  state.projectContext = context
  await setSessionState(sessionId, state, filePath)
  return state
}
