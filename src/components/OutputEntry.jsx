import ValueRenderer from './values/ValueRenderer'

export default function OutputEntry({ code, result }) {
  return (
    <div className="py-1.5 border-b border-gray-800">
      <div className="flex items-start gap-2">
        <span className="text-blue-400 select-none">{'>'}</span>
        <pre className="text-gray-100 text-sm whitespace-pre-wrap">{code}</pre>
      </div>
      <div className="flex items-start gap-2 mt-1">
        <span className="text-gray-600 select-none">{'<'}</span>
        <div className="text-sm">
          <ValueRenderer
            id={result.root}
            serialized={result.serialized}
          />
        </div>
      </div>
    </div>
  )
}
