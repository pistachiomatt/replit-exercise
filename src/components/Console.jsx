import { useState } from 'react'
import { evaluate } from '../api'
import InputLine from './InputLine'
import OutputEntry from './OutputEntry'

const SESSION_ID = 'flatval-session'

export default function Console() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(false)

  async function handleSubmit(code) {
    setLoading(true)
    try {
      const result = await evaluate(code, SESSION_ID)
      setEntries((prev) => [...prev, { code, result }])
    } catch (err) {
      setEntries((prev) => [
        ...prev,
        {
          code,
          result: {
            root: 'err',
            serialized: {
              err: {
                type: 'error',
                value: { name: 'NetworkError', message: err.message, stack: '' },
              },
            },
          },
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-3 py-2">
        {entries.map((entry, i) => (
          <OutputEntry key={i} code={entry.code} result={entry.result} />
        ))}
      </div>
      <div className="px-3">
        <InputLine onSubmit={handleSubmit} disabled={loading} />
      </div>
    </div>
  )
}
