import { useState } from 'react'
import 'katex/dist/katex.min.css'
import './App.css'
import ChatComposer from './components/ChatComposer'
import ChatHeader from './components/ChatHeader'
import MessageList from './components/MessageList'
import { sendChat } from './services/chatApi'

function App() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSend(content) {
    const conversation = [...messages, { role: 'user', content }]
    setMessages(conversation)
    setError('')
    setLoading(true)

    try {
      const reply = await sendChat(conversation)
      setMessages([...conversation, { role: 'assistant', content: reply }])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reach the backend.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="chat">
      <ChatHeader />
      <MessageList messages={messages} loading={loading} error={error} />
      <ChatComposer onSend={handleSend} loading={loading} />
    </main>
  )
}

export default App
