import { useState, useRef, useEffect } from 'react'

export default function InputLine({ onSubmit, disabled }) {
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
  }, [value])

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      const code = value.trim()
      if (!code || disabled) return
      onSubmit(code)
      setValue('')
    }
  }

  return (
    <div className="flex items-start gap-2 py-2 border-t border-gray-700">
      <span className="text-blue-400 select-none leading-6">{'>'}</span>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder="Enter JavaScript..."
        rows={1}
        className="flex-1 bg-transparent text-gray-100 outline-none resize-none font-mono text-sm leading-6 placeholder-gray-600"
      />
    </div>
  )
}
