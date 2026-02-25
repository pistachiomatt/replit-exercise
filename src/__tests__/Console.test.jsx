import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Console from '../components/Console'

function renderConsole(overrides = {}) {
  const props = {
    sessionId: 'test-session',
    entries: [],
    onAddEntry: vi.fn(),
    onNewSession: vi.fn(),
    ...overrides,
  }
  render(<Console {...props} />)
  return props
}

describe('Console', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the input prompt', () => {
    renderConsole()
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('calls onAddEntry after eval', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          root: 'a',
          serialized: { a: { type: 'number', value: 42 } },
        }),
    })

    const props = renderConsole()
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: '40 + 2' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    await waitFor(() => {
      expect(props.onAddEntry).toHaveBeenCalledWith(
        expect.objectContaining({ code: '40 + 2' }),
      )
    })
  })

  it('renders provided entries', () => {
    renderConsole({
      entries: [
        {
          code: 'hello',
          result: {
            root: 'a',
            serialized: { a: { type: 'number', value: 99 } },
          },
        },
      ],
    })
    expect(screen.getByText('hello')).toBeInTheDocument()
    expect(screen.getByText('99')).toBeInTheDocument()
  })

  it('does not submit on Shift+Enter', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    renderConsole()
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: 'line1' } })
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: true })

    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('calls onNewSession when /new is submitted', () => {
    const props = renderConsole()
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: '/new' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    expect(props.onNewSession).toHaveBeenCalled()
  })
})
