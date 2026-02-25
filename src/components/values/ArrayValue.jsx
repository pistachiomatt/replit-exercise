import { useState } from 'react'
import ValueRenderer from './ValueRenderer'

export default function ArrayValue({ entry, id, serialized, visited, defaultExpanded = true }) {
  const [expanded, setExpanded] = useState(defaultExpanded)
  const items = entry.value

  return (
    <span className="inline">
      <span
        className="text-gray-400 cursor-pointer select-none hover:text-gray-200"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="text-xs mr-1">{expanded ? '▼' : '▶'}</span>
        <span className="text-purple-300">Array({items.length})</span>
        <span className="text-gray-500"> {'['}
          {!expanded && '...]'}
        </span>
      </span>
      {expanded && (
        <div className="pl-4 border-l border-gray-700 ml-2">
          {items.map((itemId, i) => (
            <div key={i} className="flex gap-1">
              <span className="text-gray-500">{i}:</span>
              <ValueRenderer
                id={itemId}
                serialized={serialized}
                visited={new Set(visited)}
                defaultExpanded={false}
              />
            </div>
          ))}
          <span className="text-gray-500">{']'}</span>
        </div>
      )}
    </span>
  )
}
