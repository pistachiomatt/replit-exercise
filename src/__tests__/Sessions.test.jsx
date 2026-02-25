import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import App from '../App'

function mockFetchWith(value) {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(value),
  })
}

function getInput() {
  return screen.getByRole('textbox')
}

function submitCode(code) {
  const input = getInput()
  fireEvent.change(input, { target: { value: code } })
  fireEvent.keyDown(input, { key: 'Enter' })
}

describe('Sessions', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('starts with one session', () => {
    render(<App />)
    expect(getInput()).toBeInTheDocument()
  })

  it('/new creates a new session with clean state', async () => {
    mockFetchWith({
      root: 'a',
      serialized: { a: { type: 'number', value: 42 } },
    })

    render(<App />)
    submitCode('let x = 42')

    await waitFor(() => {
      expect(screen.getByText('42')).toBeInTheDocument()
    })

    // /new clears the view
    submitCode('/new')

    await waitFor(() => {
      expect(screen.queryByText('42')).not.toBeInTheDocument()
    })
  })

  it('/new uses a different sessionId for API calls', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          root: 'a',
          serialized: { a: { type: 'number', value: 1 } },
        }),
    })

    render(<App />)
    submitCode('first')

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(1))
    const firstSessionId = JSON.parse(fetchSpy.mock.calls[0][1].body).sessionId

    // /new creates a new session — Console remounts, re-query input
    submitCode('/new')

    // Need to re-query since Console remounted
    submitCode('second')

    await waitFor(() => expect(fetchSpy).toHaveBeenCalledTimes(2))
    const secondSessionId = JSON.parse(fetchSpy.mock.calls[1][1].body).sessionId

    expect(firstSessionId).not.toBe(secondSessionId)
  })

  it('can switch back to a previous session and see its entries', async () => {
    mockFetchWith({
      root: 'a',
      serialized: { a: { type: 'number', value: 42 } },
    })

    render(<App />)
    submitCode('let x = 42')

    await waitFor(() => {
      expect(screen.getByText('42')).toBeInTheDocument()
    })

    submitCode('/new')

    await waitFor(() => {
      expect(screen.queryByText('42')).not.toBeInTheDocument()
    })

    // Open the dropdown and switch back
    fireEvent.click(screen.getByTestId('session-dropdown-toggle'))
    const sessionItems = screen.getAllByTestId('session-item')
    fireEvent.click(sessionItems[0])

    // Old entries should be restored
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('names sessions by the first 100 chars of last input', async () => {
    mockFetchWith({
      root: 'a',
      serialized: { a: { type: 'number', value: 1 } },
    })

    render(<App />)
    submitCode('console.log("hello world")')

    await waitFor(() => expect(screen.getByText('1')).toBeInTheDocument())

    submitCode('/new')

    fireEvent.click(screen.getByTestId('session-dropdown-toggle'))
    expect(screen.getByText('console.log("hello world")')).toBeInTheDocument()
  })
})
