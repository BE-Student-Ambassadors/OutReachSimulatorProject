/**
 * CyberLock Dev Mode Utilities
 * Accessible via `?dev=true` (or `?dev`) in the URL query parameter and persisted for the tab session.
 */

const DEV_SESSION_KEY = 'besa_cyberlock_dev_mode'

function parseDevParam(params: URLSearchParams): boolean | null {
  for (const [key, val] of params.entries()) {
    if (key.toLowerCase() !== 'dev') continue
    const v = val.toLowerCase()
    if (v === 'false' || v === '0') return false
    return true
  }
  return null
}

export function isCyberlockDevMode(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const searchResult = parseDevParam(new URLSearchParams(window.location.search))
    if (searchResult !== null) {
      if (searchResult) sessionStorage.setItem(DEV_SESSION_KEY, '1')
      else sessionStorage.removeItem(DEV_SESSION_KEY)
      return searchResult
    }

    if (window.location.hash) {
      const hashQuery = window.location.hash.split('?')[1]
      if (hashQuery) {
        const hashResult = parseDevParam(new URLSearchParams(hashQuery))
        if (hashResult !== null) {
          if (hashResult) sessionStorage.setItem(DEV_SESSION_KEY, '1')
          else sessionStorage.removeItem(DEV_SESSION_KEY)
          return hashResult
        }
      }
    }

    return sessionStorage.getItem(DEV_SESSION_KEY) === '1'
  } catch {
    // ignore
  }
  return false
}

export interface DevPresetLockbox {
  serial: string
  recordId: string
  combination: string
  label: string
}

export const DEV_LOCKBOX_PRESETS: DevPresetLockbox[] = [
  { serial: 'BESA-0001', recordId: '1003', combination: '4826', label: 'Vault Alpha' },
  { serial: 'BESA-0002', recordId: '1014', combination: '1937', label: 'Vault Bravo' },
  { serial: 'BESA-0003', recordId: '1027', combination: '6504', label: 'Vault Charlie' },
  { serial: 'BESA-0004', recordId: '1038', combination: '2719', label: 'Vault Delta' },
  { serial: 'BESA-0005', recordId: '1003', combination: '4826', label: 'Vault Echo' },
]
