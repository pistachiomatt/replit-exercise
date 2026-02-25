import NumberValue from './NumberValue'
import StringValue from './StringValue'
import BooleanValue from './BooleanValue'
import NullValue from './NullValue'
import UndefinedValue from './UndefinedValue'
import ObjectValue from './ObjectValue'
import ArrayValue from './ArrayValue'
import ErrorValue from './ErrorValue'
import CircularRef from './CircularRef'

const PRIMITIVE_COMPONENTS = {
  number: NumberValue,
  string: StringValue,
  boolean: BooleanValue,
  null: NullValue,
  undefined: UndefinedValue,
}

export default function ValueRenderer({ id, serialized, visited = new Set(), defaultExpanded = true }) {
  const entry = serialized[id]
  if (!entry) return <span className="text-gray-500">unknown</span>

  const PrimitiveComponent = PRIMITIVE_COMPONENTS[entry.type]
  if (PrimitiveComponent) {
    return <PrimitiveComponent value={entry.value} />
  }

  if (entry.type === 'error') {
    return <ErrorValue value={entry.value} />
  }

  // Circular reference detection (only for object/array)
  if (visited.has(id)) {
    const typeName = entry.type === 'array' ? 'Array' : 'Object'
    return <CircularRef id={id} serialized={serialized} typeName={typeName} />
  }
  const nextVisited = new Set(visited)
  nextVisited.add(id)

  if (entry.type === 'object') {
    return (
      <ObjectValue
        entry={entry}
        id={id}
        serialized={serialized}
        visited={nextVisited}
        defaultExpanded={defaultExpanded}
      />
    )
  }

  if (entry.type === 'array') {
    return (
      <ArrayValue
        entry={entry}
        id={id}
        serialized={serialized}
        visited={nextVisited}
        defaultExpanded={defaultExpanded}
      />
    )
  }

  return <span className="text-gray-500">[{entry.type}]</span>
}
