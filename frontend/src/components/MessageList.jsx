import ReactMarkdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

export default function MessageList({ messages, loading, error }) {
  return (
    <section className="messages" aria-live="polite">
      {messages.length === 0 && (
        <p className="welcome">Send a message to start chatting.</p>
      )}

      {messages.map((message, index) => (
        <div
          className={`message ${message.role}`}
          key={`${message.role}-${index}`}
        >
          <span className="message-label">
            {message.role === 'user' ? 'You' : 'Assistant'}
          </span>
          <div className="message-content">
            <ReactMarkdown
              remarkPlugins={[remarkMath]}
              rehypePlugins={[rehypeKatex]}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
      ))}

      {loading && (
        <div className="message assistant">
          <p>Thinking…</p>
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
    </section>
  )
}
