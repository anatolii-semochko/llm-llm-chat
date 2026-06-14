import React from 'react'
import Message from './Message'

const MessageList = ({ messages }) => {
  return (
    <div className="msg_history">
      {messages.length === 0 && (
        <div className="incoming_msg">
          <div className="incoming_msg_img">
            <img src="https://ptetutorials.com/images/user-profile.png" alt="ai" />
          </div>
          <div className="received_msg">
            <div className="received_withd_msg">
              <p>Hello! I'm ready to help you with any questions. Choose a model from the left or just start chatting.</p>
              <span className="time_date">Now</span>
            </div>
          </div>
        </div>
      )}
      {messages.map((message, index) => (
        <Message
          key={index}
          type={message.type}
          text={message.text}
          datetime={message.datetime}
          model={message.model}
        />
      ))}
    </div>
  )
}

export default MessageList