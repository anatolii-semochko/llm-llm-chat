import React from 'react'
import { useChatContext } from '../../../contexts/ChatContext'
import MessageList from '../../MessageList'
import MessageInput from '../../MessageInput'

const Chat = () => {
  const { messages, addMessage, currentModel } = useChatContext()

  const handleSendMessage = (text) => {
    // Add user message
    addMessage({
      type: 'request',
      text: text
    })

    // Simulate AI response (placeholder)
    setTimeout(() => {
      addMessage({
        type: 'response',
        text: `This is a simulated response from ${currentModel}. In the next phase, this will connect to actual AI APIs.`
      })
    }, 1000)
  }

  return (
    <div className="mesgs">
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  )
}

export default Chat