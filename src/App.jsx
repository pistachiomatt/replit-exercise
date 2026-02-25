import Console from './components/Console'

export default function App() {
  return (
    <div className="h-screen bg-gray-900 text-white font-mono flex flex-col">
      <div className="px-4 py-2 border-b border-gray-700 text-sm text-gray-400">
        Flatval Console
      </div>
      <div className="flex-1 min-h-0">
        <Console />
      </div>
    </div>
  )
}
