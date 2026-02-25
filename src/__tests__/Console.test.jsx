import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Console from '../components/Console'

describe('Console', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the input prompt', () => {
    render(<Console />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('submits code on Enter and displays result', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          root: 'a',
          serialized: { a: { type: 'number', value: 42 } },
        }),
    })

    render(<Console />)
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: '40 + 2' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    await waitFor(() => {
      expect(screen.getByText('42')).toBeInTheDocument()
    })

    // Input code should be shown in the log
    expect(screen.getByText('40 + 2')).toBeInTheDocument()
  })

  it('does not submit on Shift+Enter (allows multiline)', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')

    render(<Console />)
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: 'line1' } })
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: true })

    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('shows an error result when the API returns an error type', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          root: 'e',
          serialized: {
            e: {
              type: 'error',
              value: {
                name: 'TypeError',
                message: 'oops',
                stack: 'TypeError: oops\n    at eval:1',
              },
            },
          },
        }),
    })

    render(<Console />)
    const input = screen.getByRole('textbox')

    fireEvent.change(input, { target: { value: 'bad()' } })
    fireEvent.keyDown(input, { key: 'Enter' })

    await waitFor(() => {
      expect(screen.getByText('TypeError')).toBeInTheDocument()
      expect(screen.getByText('oops')).toBeInTheDocument()
    })
  })
})
