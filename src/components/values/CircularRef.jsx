import { useState } from 'react'
import ValueRenderer from './ValueRenderer'

export default function CircularRef({ id, serialized, typeName }) {
  const [expanded, setExpanded] = useState(false)

  if (expanded) {
    return (
      <ValueRenderer
        id={id}
        serialized={serialized}
        visited={new Set()}
        defaultExpanded={true}
      />
    )
  }

  return (
    <span
      className="text-purple-400 cursor-pointer select-none hover:text-purple-300"
      onClick={() => setExpanded(true)}
    >
      <span className="text-xs mr-1">▶</span>
      [Circular → {typeName}]
    </span>
  )
}
