interface SessionData {
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
  provider: 'auto' | 'gemini' | 'openai'
  model: string
  timestamp: number
}

const SESSION_STORAGE_KEY = 'cligent-sessions'
const CURRENT_SESSION_KEY = 'cligent-current-session'
const MAX_SESSIONS = 10

export class SessionManager {
  static generateSessionId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
  }

  static getCurrentSessionId(): string {
    let sessionId = localStorage.getItem(CURRENT_SESSION_KEY)
    if (!sessionId) {
      sessionId = this.generateSessionId()
      localStorage.setItem(CURRENT_SESSION_KEY, sessionId)
    }
    return sessionId
  }

  static setCurrentSessionId(sessionId: string): void {
    localStorage.setItem(CURRENT_SESSION_KEY, sessionId)
  }

  static getAllSessions(): Record<string, SessionData> {
    try {
      const data = localStorage.getItem(SESSION_STORAGE_KEY)
      return data ? JSON.parse(data) : {}
    } catch (error) {
      console.error('Failed to load sessions:', error)
      return {}
    }
  }

  static saveSession(sessionId: string, data: Omit<SessionData, 'timestamp'>): void {
    try {
      const sessions = this.getAllSessions()
      sessions[sessionId] = {
        ...data,
        timestamp: Date.now()
      }

      // Keep only the most recent sessions
      const sessionEntries = Object.entries(sessions)
      if (sessionEntries.length > MAX_SESSIONS) {
        const sortedSessions = sessionEntries
          .sort(([, a], [, b]) => b.timestamp - a.timestamp)
          .slice(0, MAX_SESSIONS)
        
        const trimmedSessions = Object.fromEntries(sortedSessions)
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(trimmedSessions))
      } else {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions))
      }
    } catch (error) {
      console.error('Failed to save session:', error)
    }
  }

  static loadSession(sessionId: string): SessionData | null {
    try {
      const sessions = this.getAllSessions()
      return sessions[sessionId] || null
    } catch (error) {
      console.error('Failed to load session:', error)
      return null
    }
  }

  static deleteSession(sessionId: string): void {
    try {
      const sessions = this.getAllSessions()
      delete sessions[sessionId]
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions))
    } catch (error) {
      console.error('Failed to delete session:', error)
    }
  }

  static getSessionList(): Array<{ id: string; title: string; timestamp: number; messageCount: number }> {
    try {
      const sessions = this.getAllSessions()
      return Object.entries(sessions).map(([id, data]) => ({
        id,
        title: this.generateSessionTitle(data.messages),
        timestamp: data.timestamp,
        messageCount: data.messages.length
      })).sort((a, b) => b.timestamp - a.timestamp)
    } catch (error) {
      console.error('Failed to get session list:', error)
      return []
    }
  }

  static generateSessionTitle(messages: SessionData['messages']): string {
    const userMessages = messages.filter(m => m.role === 'user')
    if (userMessages.length === 0) return 'New Chat'
    
    const firstMessage = userMessages[0].content
    // Extract the first meaningful part of the message
    const title = firstMessage.split('\n')[0].slice(0, 50)
    return title || 'New Chat'
  }

  static createNewSession(): string {
    const sessionId = this.generateSessionId()
    this.setCurrentSessionId(sessionId)
    return sessionId
  }
}