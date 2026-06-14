import React from 'react'
import { useChatContext } from '../../../contexts/ChatContext'

const Header = () => {
  const { startNewChat } = useChatContext()

  const handleNewChat = () => {
    startNewChat()
  }

  return (
    <div className="headind_srch">
      <div className="recent_heading">
        <h4>AI Models</h4>
      </div>
      <div className="srch_bar">
        <button
          className="btn btn-primary btn-sm"
          onClick={handleNewChat}
          title="Start new chat"
        >
          <i className="fa fa-plus" aria-hidden="true"></i> New Chat
        </button>
      </div>
    </div>
  )
}

export default Header