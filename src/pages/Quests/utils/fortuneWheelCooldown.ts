const STORAGE_KEY = 'fortuna-wheel-last-spin-at'

export const WHEEL_COOLDOWN_MS = 24 * 60 * 60 * 1000

export function getLastWheelSpinAt(): number | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw == null) return null
    const n = Number(raw)
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

export function setLastWheelSpinAt(timestamp: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(timestamp))
  } catch {
    /* ignore quota / private mode */
  }
}

/** Сколько миллисекунд ждать до следующего спина (0 — можно крутить). */
export function getWheelCooldownRemainingMs(now = Date.now()): number {
  const last = getLastWheelSpinAt()
  if (last == null) return 0
  const end = last + WHEEL_COOLDOWN_MS
  return Math.max(0, end - now)
}

export function formatCooldownParts(remainingMs: number): { h: string; m: string; s: string } {
  const t = Math.max(0, Math.floor(remainingMs / 1000))
  const h = Math.floor(t / 3600)
  const m = Math.floor((t % 3600) / 60)
  const s = t % 60
  return {
    h: String(h).padStart(2, '0'),
    m: String(m).padStart(2, '0'),
    s: String(s).padStart(2, '0'),
  }
}
