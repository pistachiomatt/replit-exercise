import { useState } from 'react'

export default function ErrorValue({ value }) {
  const [showStack, setShowStack] = useState(false)

  return (
    <div className="border border-red-800 bg-red-950/50 rounded px-3 py-2 my-1 max-w-xl">
      <div className="flex items-center gap-2">
        <span className="text-red-400 text-sm">✕</span>
        <span className="text-red-300 font-semibold">{value.name}</span>
      </div>
      <div className="text-red-200 text-sm ml-5 mt-0.5">{value.message}</div>
      {value.stack && (
        <div className="ml-5 mt-1">
          <span
            className="text-gray-500 text-xs cursor-pointer select-none hover:text-gray-300"
            onClick={() => setShowStack(!showStack)}
          >
            <span className="mr-1">{showStack ? '▼' : '▶'}</span>
            Stack trace
          </span>
          {showStack && (
            <pre className="text-gray-500 text-xs mt-1 whitespace-pre-wrap break-all">
              {value.stack}
            </pre>
          )}
        </div>
      )}
    </div>
  )
}
