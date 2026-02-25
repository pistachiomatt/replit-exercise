import { useState, useRef, useEffect } from 'react'

export default function SessionDropdown({ sessions, activeSessionId, onSwitch }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const otherSessions = sessions.filter((s) => s.id !== activeSessionId)

  function getLabel(session) {
    if (!session.lastInput) return 'New session'
    return session.lastInput.slice(0, 100)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        data-testid="session-dropdown-toggle"
        onClick={() => setOpen(!open)}
        className="text-xs text-gray-400 hover:text-gray-200 border border-gray-700 rounded px-2 py-1 flex items-center gap-1"
      >
        <span className="max-w-48 truncate">
          {getLabel(sessions.find((s) => s.id === activeSessionId))}
        </span>
        <span className="text-[10px]">{open ? '▲' : '▼'}</span>
      </button>
      {open && otherSessions.length > 0 && (
        <div className="absolute right-0 top-full mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-10 min-w-56 max-h-64 overflow-y-auto">
          {otherSessions.map((session) => (
            <button
              key={session.id}
              data-testid="session-item"
              onClick={() => {
                onSwitch(session.id)
                setOpen(false)
              }}
              className="block w-full text-left px-3 py-1.5 text-xs text-gray-300 hover:bg-gray-700 truncate"
            >
              {getLabel(session)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
