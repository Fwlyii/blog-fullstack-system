const memory = new Map()

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
  } catch {
    return null
  }

  return null
}

export function readJson(key, fallbackValue = null) {
  const storage = getStorage()
  const raw = storage ? storage.getItem(key) : memory.get(key)

  if (!raw) return fallbackValue

  try {
    return JSON.parse(raw)
  } catch {
    return fallbackValue
  }
}

export function writeJson(key, value) {
  const raw = JSON.stringify(value)
  const storage = getStorage()

  if (storage) {
    storage.setItem(key, raw)
  } else {
    memory.set(key, raw)
  }
}

export function removeItem(key) {
  const storage = getStorage()

  if (storage) {
    storage.removeItem(key)
  } else {
    memory.delete(key)
  }
}
