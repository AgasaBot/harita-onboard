// Storage that degrades gracefully: real localStorage when available,
// in-memory fallback when sandboxed (private mode, embedded preview, etc.).
const memory = new Map<string, string>()

function available(): boolean {
  try {
    const k = '__harita_probe__'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

const hasLS = typeof window !== 'undefined' && available()

export const storage = {
  get(key: string): string | null {
    if (hasLS) return window.localStorage.getItem(key)
    return memory.get(key) ?? null
  },
  set(key: string, value: string) {
    if (hasLS) window.localStorage.setItem(key, value)
    else memory.set(key, value)
  },
  remove(key: string) {
    if (hasLS) window.localStorage.removeItem(key)
    else memory.delete(key)
  },
}
