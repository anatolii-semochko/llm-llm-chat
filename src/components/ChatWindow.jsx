import React, { useState } from 'react'
import MessageList from './MessageList'
import MessageInput from './MessageInput'

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'incoming',
      text: 'Hello! I\'m ready to help you with any questions. Choose a model from the left or just start chatting.',
      time: 'Just now'
    }
  ])

  const handleSendMessage = (text) => {
    const newMessage = {
      id: Date.now(),
      type: 'outgoing',
      text: text,
      time: new Date().toLocaleTimeString()
    }
    setMessages([...messages, newMessage])
  }

  return (
    <div className="mesgs">
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  )
}

export default ChatWindow