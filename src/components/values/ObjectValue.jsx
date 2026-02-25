import { useState } from 'react'
import ValueRenderer from './ValueRenderer'

export default function ObjectValue({ entry, id, serialized, visited, defaultExpanded = true }) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const pairs = entry.value

  return (
    <span className="inline">
      <span
        className="text-gray-400 cursor-pointer select-none hover:text-gray-200"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="text-xs mr-1">{expanded ? '▼' : '▶'}</span>
        <span className="text-purple-300">Object</span>
        <span className="text-gray-500"> {'{'}
          {!expanded && '...}'}
        </span>
      </span>
      {expanded && (
        <div className="pl-4 border-l border-gray-700 ml-2">
          {pairs.map(({ key, value }, i) => {
            const keyEntry = serialized[key]
            const keyLabel = keyEntry?.type === 'string' ? keyEntry.value : key
            return (
              <div key={i} className="flex gap-1">
                <span className="text-gray-400">{keyLabel}:</span>
                <ValueRenderer
                  id={value}
                  serialized={serialized}
                  visited={new Set(visited)}
                  defaultExpanded={false}
                />
              </div>
            )
          })}
          <span className="text-gray-500">{'}'}</span>
        </div>
      )}
    </span>
  )
}
