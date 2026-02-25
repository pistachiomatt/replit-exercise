const API_URL = 'https://cfe5449c-1dee-4d0a-a05d-fa43ad453bb0-00-1mbgb0ysgamjo.janeway.replit.dev'

export async function evaluate(code, sessionId) {
  const res = await fetch(`${API_URL}/eval`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, sessionId }),
  })

  if (!res.ok) {
    throw new Error(`Eval failed: ${res.status} ${res.statusText}`)
  }

  return res.json()
}
