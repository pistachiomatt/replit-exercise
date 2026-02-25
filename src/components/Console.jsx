import { useState } from 'react'
import { evaluate } from '../api'
import InputLine from './InputLine'
import OutputEntry from './OutputEntry'

export default function Console({ sessionId, entries, onAddEntry, onNewSession }) {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(code) {
    if (code === '/new') {
      onNewSession()
      return
    }

    setLoading(true)
    try {
      const result = await evaluate(code, sessionId)
      onAddEntry({ code, result })
    } catch (err) {
      onAddEntry({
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
      })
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
