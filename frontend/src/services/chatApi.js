const API_URL = 'http://localhost:8000/chat'

export async function sendChat(messages) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'The chat request failed.')
  }
  if (typeof data.reply !== 'string') {
    throw new Error('The backend response did not contain a reply.')
  }

  return data.reply
}
