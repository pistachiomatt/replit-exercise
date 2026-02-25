import { describe, it, expect, vi, beforeEach } from 'vitest'
import { evaluate } from '../api'

describe('evaluate', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it('sends code and sessionId to POST /eval', async () => {
    const mockResponse = {
      root: 'abc',
      serialized: { abc: { type: 'number', value: 3 } },
    }
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    })

    const result = await evaluate('1 + 2', 'test-session')

    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/eval'),
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: '1 + 2', sessionId: 'test-session' }),
      }),
    )
    expect(result).toEqual(mockResponse)
  })

  it('throws on non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
    })

    await expect(evaluate('bad', 'test-session')).rejects.toThrow()
  })
})
