import { useState } from 'react'

export default function ChatComposer({ onSend, loading }) {
  const [draft, setDraft] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const content = draft.trim()
    if (!content || loading) return

    setDraft('')
    onSend(content)
  }

  return (
    <>
      <form className="composer" onSubmit={handleSubmit}>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          placeholder="Write a message…"
          aria-label="Message"
          rows={1}
          disabled={loading}
        />
        <button type="submit" disabled={loading || !draft.trim()}>
          {loading ? '…' : 'Send'}
        </button>
      </form>
      <p className="hint">Enter to send · Shift+Enter for a new line</p>
    </>
  )
}
