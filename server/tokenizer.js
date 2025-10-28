// Lightweight token estimator (approximation)
// Rough heuristic: ~4 chars per token on average; cap at word granularity.
export function estimateTokens(text = '') {
  if (!text) return 0
  const charBased = Math.ceil(text.length / 4)
  const words = text.trim().split(/\s+/).filter(Boolean).length
  const wordBased = Math.ceil(words * 1.3)
  return Math.max(1, Math.min(charBased, wordBased * 2))
}

export function estimateMessageTokens(messages = []) {
  return messages.reduce((sum, m) => sum + estimateTokens(m.content || ''), 0)
}
