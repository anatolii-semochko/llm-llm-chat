import React from 'react'
import { useChatContext } from '../contexts/ChatContext'

const ModelList = () => {
  const { currentModel, changeModel, startNewChat } = useChatContext()

  const models = [
    {
      id: 'gpt-3.5',
      name: 'GPT-3.5',
      status: 'Active',
      description: 'Fast and efficient model for general conversations'
    },
    {
      id: 'gpt-4',
      name: 'GPT-4',
      status: 'Premium',
      description: 'Advanced model with better reasoning capabilities'
    },
    {
      id: 'claude',
      name: 'Claude',
      status: 'Available',
      description: 'Anthropic\'s AI assistant for helpful conversations'
    },
    {
      id: 'gemini',
      name: 'Gemini',
      status: 'New',
      description: 'Google\'s multimodal AI model'
    }
  ]

  const handleModelSelect = (modelId) => {
    changeModel(modelId)
  }

  const handleNewChat = () => {
    startNewChat()
  }

  return (
    <div className="inbox_people">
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
      <div className="inbox_chat scroll">
        {models.map((model) => (
          <div
            key={model.id}
            className={`chat_list ${currentModel === model.id ? 'active_chat' : ''}`}
            data-model={model.id}
            onClick={() => handleModelSelect(model.id)}
            style={{ cursor: 'pointer' }}
          >
            <div className="chat_people">
              <div className="chat_img">
                <img src="https://ptetutorials.com/images/user-profile.png" alt={model.name} />
              </div>
              <div className="chat_ib">
                <h5>{model.name} <span className="chat_date">{model.status}</span></h5>
                <p>{model.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ModelList