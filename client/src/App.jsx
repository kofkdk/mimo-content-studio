import { useState, useRef, useEffect } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [activeTab, setActiveTab] = useState('chat')
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [genType, setGenType] = useState('article')
  const [genPrompt, setGenPrompt] = useState('')
  const [genResult, setGenResult] = useState('')
  const [language, setLanguage] = useState('en')
  const chatEndRef = useRef(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: 'user', content: input }
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setMessages([...newMessages, { role: 'assistant', content: data.content }])
    } catch (err) {
      setMessages([...newMessages, { role: 'assistant', content: `Error: ${err.message}` }])
    }
    setLoading(false)
  }

  const generateContent = async () => {
    if (!genPrompt.trim() || loading) return
    setLoading(true)
    setGenResult('')

    try {
      const res = await fetch(`${API_URL}/api/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: genType, prompt: genPrompt, language }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setGenResult(data.content)
    } catch (err) {
      setGenResult(`Error: ${err.message}`)
    }
    setLoading(false)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🚀 MiMo Content Studio</h1>
        <p className="subtitle">Powered by Xiaomi MiMo-V2.5-Pro</p>
      </header>

      <nav className="tabs">
        <button className={activeTab === 'chat' ? 'active' : ''} onClick={() => setActiveTab('chat')}>
          💬 Chat
        </button>
        <button className={activeTab === 'generate' ? 'active' : ''} onClick={() => setActiveTab('generate')}>
          ✨ Generate
        </button>
      </nav>

      {activeTab === 'chat' && (
        <div className="chat-container">
          <div className="messages">
            {messages.length === 0 && (
              <div className="empty-state">
                <p>👋 Start a conversation with MiMo AI</p>
                <div className="suggestions">
                  <button onClick={() => setInput('Explain quantum computing in simple terms')}>Explain quantum computing</button>
                  <button onClick={() => setInput('Write a Python function to sort a list')}>Write Python code</button>
                  <button onClick={() => setInput('Give me 5 startup ideas for 2026')}>Startup ideas</button>
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.role}`}>
                <span className="role">{msg.role === 'user' ? '👤' : '🤖'}</span>
                <div className="content">{msg.content}</div>
              </div>
            ))}
            {loading && <div className="message assistant"><span className="role">🤖</span><div className="content typing">Thinking...</div></div>}
            <div ref={chatEndRef} />
          </div>
          <div className="input-area">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message..."
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>Send</button>
          </div>
        </div>
      )}

      {activeTab === 'generate' && (
        <div className="generate-container">
          <div className="gen-controls">
            <div className="control-group">
              <label>Content Type</label>
              <select value={genType} onChange={(e) => setGenType(e.target.value)}>
                <option value="article">📝 Article</option>
                <option value="social">📱 Social Media Post</option>
                <option value="email">📧 Professional Email</option>
                <option value="summary">📋 Summarize Text</option>
                <option value="translate">🌐 Translate</option>
                <option value="code">💻 Code Generation</option>
              </select>
            </div>
            <div className="control-group">
              <label>Language</label>
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="en">English</option>
                <option value="zh">中文</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="ja">日本語</option>
                <option value="ko">한국어</option>
              </select>
            </div>
          </div>
          <textarea
            className="gen-input"
            value={genPrompt}
            onChange={(e) => setGenPrompt(e.target.value)}
            placeholder={genType === 'summary' ? 'Paste text to summarize...' : genType === 'translate' ? 'Paste text to translate...' : 'Describe what you want to generate...'}
            rows={4}
          />
          <button className="gen-btn" onClick={generateContent} disabled={loading}>
            {loading ? '⏳ Generating...' : '✨ Generate'}
          </button>
          {genResult && (
            <div className="gen-result">
              <div className="result-header">
                <h3>Result</h3>
                <button onClick={() => navigator.clipboard.writeText(genResult)}>📋 Copy</button>
              </div>
              <pre>{genResult}</pre>
            </div>
          )}
        </div>
      )}

      <footer className="footer">
        <p>Built with Xiaomi MiMo API • <a href="https://platform.xiaomimimo.com" target="_blank">platform.xiaomimimo.com</a></p>
      </footer>
    </div>
  )
}

export default App