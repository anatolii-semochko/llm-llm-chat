import React from 'react'
import { useChatContext } from '../../../contexts/ChatContext'
import Session from './tabs/Session'
import Settings from './tabs/Settings'
import Logs from './tabs/Logs'

const Tabs = () => {
  const { sideBarTab, changeSideBarTab, currentModel, changeModel } = useChatContext()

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

  const handleTabChange = (tabName) => {
    changeSideBarTab(tabName)
  }

  const renderTabContent = () => {
    switch (sideBarTab) {
      case 'sessions':
        return <Session />
      case 'settings':
        return <Settings />
      case 'logs':
        return <Logs />
      case 'models':
      default:
        return (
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
        )
    }
  }

  return (
    <>
      {/* Tab Navigation */}
      <div className="tab-navigation" style={{ borderBottom: '1px solid #ddd', padding: '10px 20px' }}>
        <div className="btn-group btn-group-sm" role="group">
          <button
            type="button"
            className={`btn ${sideBarTab === 'models' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => handleTabChange('models')}
          >
            Models
          </button>
          <button
            type="button"
            className={`btn ${sideBarTab === 'sessions' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => handleTabChange('sessions')}
          >
            Sessions
          </button>
          <button
            type="button"
            className={`btn ${sideBarTab === 'settings' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => handleTabChange('settings')}
          >
            Settings
          </button>
          <button
            type="button"
            className={`btn ${sideBarTab === 'logs' ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => handleTabChange('logs')}
          >
            Logs
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {renderTabContent()}
      </div>
    </>
  )
}

export default Tabs