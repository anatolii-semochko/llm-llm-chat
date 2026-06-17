import React, { useState } from 'react'
import { useChatContext } from '../../../contexts/ChatContext'
import MessageList from '../../MessageList'
import MessageInput from '../../MessageInput'

function buildMessages(sessionMessages, newText, currentPrompt, prompts) {
  const msgs = []

  if (currentPrompt) {
    const promptData = prompts.find(p => p.name === currentPrompt)
    if (promptData) {
      let systemContent = promptData.prompt || ''
      if (promptData.contexts) {
        systemContent += '\n\nContext:\n' + promptData.contexts
      }
      msgs.push({ role: 'system', content: systemContent })
    }
  }

  sessionMessages.forEach(msg => {
    msgs.push({
      role: msg.type === 'request' ? 'user' : 'assistant',
      content: msg.text,
    })
  })

  msgs.push({ role: 'user', content: newText })

  return msgs
}

const Chat = () => {
  const { messages, addMessage, addLogEntry, currentModel, currentPrompt, prompts } = useChatContext()
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (text) => {
    addMessage({ type: 'request', text })

    const apiMessages = buildMessages(messages, text, currentPrompt, prompts)
    const startTime = Date.now()

    setIsLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: currentModel, messages: apiMessages }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Request failed')
      }

      addMessage({ type: 'response', text: data.content })

      addLogEntry({
        request: { provider: currentModel, messages: apiMessages },
        response: data,
        tokens: data.usage?.total_tokens || 0,
        timeExecuting: data.timeExecuting || (Date.now() - startTime) / 1000,
      })
    } catch (error) {
      addMessage({ type: 'response', text: `Error: ${error.message}` })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mesgs">
      <MessageList messages={messages} />
      {isLoading && (
        <div className="incoming_msg" style={{ padding: '10px 20px' }}>
          <div className="incoming_msg_img">
            <img src="https://ptetutorials.com/images/user-profile.png" alt="ai" />
          </div>
          <div className="received_msg">
            <div className="received_withd_msg">
              <p style={{ color: '#aaa', fontStyle: 'italic' }}>Thinking...</p>
            </div>
          </div>
        </div>
      )}
      <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  )
}

export default Chat
