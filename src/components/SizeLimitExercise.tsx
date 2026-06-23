import React, { useEffect, useState } from 'react'
import { safeLocalSet, safeLocalGet, safeLocalRemove } from '../utils/storage'

const SizeLimitExercise: React.FC = () => {
  // Key for localStorage
  const [key, setKey] = useState('workshop-data')
  // Max allowed bytes
  const [maxBytes, setMaxBytes] = useState<number>(5120)
  // JSON text to save
  const [text, setText] = useState('{"notes":"small example"}')
  // User-visible message
  const [msg, setMsg] = useState('')
  // Parsed saved value preview
  const [saved, setSaved] = useState<any>(null)

  // Load saved value for the current key when it changes
  useEffect(() => {
    setSaved(safeLocalGet(key))
  }, [key])

  const handleSave = () => {
    try {
      const parsed = JSON.parse(text)
      const result = safeLocalSet(key, parsed, Number(maxBytes))
      if (result.ok) {
        setMsg(`Saved ${result.size} bytes to localStorage under "${key}".`)
        setSaved(parsed)
      } else {
        setMsg(`Too large (${result.size} bytes). Increase limit or reduce data.`)
      }
    } catch (e) {
      setMsg('Invalid JSON input.')
    }
  }

  const handleClear = () => {
    safeLocalRemove(key)
    setSaved(null)
    setMsg('Cleared storage for key.')
  }

  return (
    <section style={{ border: '1px solid #ccc', padding: 12, margin: '20px 0', borderRadius: 6 }}>
      <h2>Exercise: Limit data stored on user device</h2>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
        <label>
          Key: <input value={key} onChange={(e) => setKey(e.target.value)} />
        </label>
        <label>
          Max bytes:
          <input
            type="number"
            value={maxBytes}
            onChange={(e) => setMaxBytes(Number(e.target.value))}
            style={{ width: 120, marginLeft: 6 }}
          />
        </label>
      </div>

      <textarea rows={6} style={{ width: '100%' }} value={text} onChange={(e) => setText(e.target.value)} />

      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={handleSave}>Save</button>
        <button onClick={handleClear}>Clear</button>
      </div>

      <div aria-live="polite" style={{ marginTop: 8 }}>{msg}</div>

      <pre style={{ background: '#fafafa', padding: 8, marginTop: 8 }}>
        {saved ? JSON.stringify(saved, null, 2) : 'No saved data'}
      </pre>
    </section>
  )
}

export default SizeLimitExercise
