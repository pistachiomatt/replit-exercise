import { useState, useCallback } from 'react'
import { nanoid } from 'nanoid'
import Console from './components/Console'
import SessionDropdown from './components/SessionDropdown'

function createSession() {
  return { id: nanoid(), entries: [], lastInput: null }
}

export default function App() {
  const [sessions, setSessions] = useState(() => [createSession()])
  const [activeSessionId, setActiveSessionId] = useState(() => sessions[0].id)

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  const handleNewSession = useCallback(() => {
    const newSession = createSession()
    setSessions((prev) => [...prev, newSession])
    setActiveSessionId(newSession.id)
  }, [])

  const handleAddEntry = useCallback(
    (entry) => {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSessionId
            ? { ...s, entries: [...s.entries, entry], lastInput: entry.code }
            : s,
        ),
      )
    },
    [activeSessionId],
  )

  return (
    <div className="h-screen bg-gray-900 text-white font-mono flex flex-col">
      <div className="px-4 py-2 border-b border-gray-700 text-sm text-gray-400 flex items-center justify-between">
        <span>Flatval Console</span>
        <SessionDropdown
          sessions={sessions}
          activeSessionId={activeSessionId}
          onSwitch={setActiveSessionId}
        />
      </div>
      <div className="flex-1 min-h-0">
        <Console
          key={activeSessionId}
          sessionId={activeSessionId}
          entries={activeSession.entries}
          onAddEntry={handleAddEntry}
          onNewSession={handleNewSession}
        />
      </div>
    </div>
  )
}
