/**
 * CyberLock State Persistence
 *
 * Saves team progress, stage, and revealed hints.
 * Note: Never persists combinations or solution keys.
 */

import type { SessionData } from '../types'

const SESSION_KEY = 'besa_cyberlock_session_v1'
const HINTS_KEY = 'besa_cyberlock_hints_v1'
const LEGACY_SCORE_KEY = 'besa_cyberlock_score_v1'

export function loadSavedSession(): SessionData | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    return JSON.parse(raw) as SessionData
  } catch {
    return null
  }
}

export function saveSession(session: SessionData): void {
  try {
    const json = JSON.stringify(session)
    sessionStorage.setItem(SESSION_KEY, json)
    localStorage.setItem(SESSION_KEY, json)
  } catch {
    // ignore quota errors
  }
}

export function clearSavedSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(HINTS_KEY)
    localStorage.removeItem(HINTS_KEY)
    sessionStorage.removeItem(LEGACY_SCORE_KEY)
    localStorage.removeItem(LEGACY_SCORE_KEY)
  } catch {
    // ignore
  }
}

export function loadSavedHints(): string[] {
  try {
    const raw = sessionStorage.getItem(HINTS_KEY) || localStorage.getItem(HINTS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as string[]
    }
    const legacy = sessionStorage.getItem(LEGACY_SCORE_KEY) || localStorage.getItem(LEGACY_SCORE_KEY)
    if (legacy) {
      const parsed = JSON.parse(legacy) as { hintsUsed?: unknown }
      if (Array.isArray(parsed?.hintsUsed)) return parsed.hintsUsed as string[]
    }
  } catch {
    // ignore
  }
  return []
}

export function saveHints(hints: string[]): void {
  try {
    const json = JSON.stringify(hints)
    sessionStorage.setItem(HINTS_KEY, json)
    localStorage.setItem(HINTS_KEY, json)
  } catch {
    // ignore
  }
}
