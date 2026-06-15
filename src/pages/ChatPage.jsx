import React from 'react'
import ModelList from '../components/ModelList'
import ChatWindow from '../components/ChatWindow'

const ChatPage = () => {
  return (
    <div className="messaging">
      <div className="inbox_msg">
        <ModelList />
        <ChatWindow />
      </div>
    </div>
  )
}

export default ChatPage