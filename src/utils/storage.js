// Utility functions to safely store and retrieve JSON in localStorage
// Comments are written in English as requested

// Return the byte size of a UTF-8 string using TextEncoder when available
export function byteSize(str) {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(str).length
  }
  // Fallback for environments where TextEncoder is not available
  return new Blob([str]).size
}

// Try to store JSON value in localStorage, but only if <= maxBytes
export function safeLocalSet(key, value, maxBytes) {
  const json = JSON.stringify(value)
  const size = byteSize(json)
  if (size > maxBytes) {
    console.warn(`Refused to store "${key}": ${size} bytes (limit ${maxBytes})`)
    return { ok: false, size }
  }
  localStorage.setItem(key, json)
  return { ok: true, size }
}

// Read and parse JSON from localStorage, returning null on failure
export function safeLocalGet(key) {
  const raw = localStorage.getItem(key)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch (e) {
    console.warn(`Failed to parse stored JSON for "${key}":`, e)
    return null
  }
}

// Remove an item from localStorage
export function safeLocalRemove(key) {
  localStorage.removeItem(key)
}
