import React from 'react'

const ModelList = () => {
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

  return (
    <div className="inbox_people">
      <div className="headind_srch">
        <div className="recent_heading">
          <h4>AI Models</h4>
        </div>
        <div className="srch_bar">
          <div className="stylish-input-group">
            <input type="text" className="search-bar" placeholder="Search" />
          </div>
        </div>
      </div>
      <div className="inbox_chat scroll">
        {models.map((model, index) => (
          <div
            key={model.id}
            className={`chat_list ${index === 0 ? 'active_chat' : ''}`}
            data-model={model.id}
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