import React from 'react'
import Message from './Message'

const MessageList = ({ messages }) => {
  return (
    <div className="msg_history">
      {messages.map((message) => (
        <Message
          key={message.id}
          type={message.type}
          text={message.text}
          time={message.time}
        />
      ))}
    </div>
  )
}

export default MessageList