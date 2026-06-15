import React from 'react'

export const ModelSelector = ({ models, currentModel, onModelSelect }) => (
  <select
    id="model-select"
    className="form-select form-select-sm"
    value={currentModel || ''}
    onChange={(e) => onModelSelect(e.target.value)}
  >
    {models.map((model) => (
      <option key={model.name} value={model.name}>
        {model.name}
      </option>
    ))}
  </select>
)

export const PromptSelector = ({ prompts, currentPrompt, onPromptSelect }) => (
  <select
    id="prompt-select"
    className="form-select form-select-sm"
    value={currentPrompt || ''}
    onChange={(e) => onPromptSelect(e.target.value)}
  >
    <option value="">-- Select Prompt --</option>
    {prompts.map((prompt) => (
      <option key={prompt.name} value={prompt.name}>
        {prompt.name}
      </option>
    ))}
  </select>
)

export const SelectorsRow = ({ models, prompts, currentModel, currentPrompt, onModelSelect, onPromptSelect }) => (
  <div className="selectors-row p-3">
    <div className="row">
      <div className="col-6">
        <ModelSelector
          models={models}
          currentModel={currentModel}
          onModelSelect={onModelSelect}
        />
      </div>
      <div className="col-6">
        <PromptSelector
          prompts={prompts}
          currentPrompt={currentPrompt}
          onPromptSelect={onPromptSelect}
        />
      </div>
    </div>
  </div>
)

export const TabButton = ({ isActive, onClick, children }) => (
  <button
    type="button"
    className={`btn ${isActive ? 'btn-primary' : 'btn-outline-secondary'}`}
    onClick={onClick}
  >
    {children}
  </button>
)

export const TabNavigation = ({ activeTab, onTabChange }) => (
  <div className="tab-navigation p-3 pt-0" style={{ borderBottom: '1px solid #ddd' }}>
    <div className="btn-group btn-group-sm" role="group">
      <TabButton
        isActive={activeTab === 'models'}
        onClick={() => onTabChange('models')}
      >
        Models
      </TabButton>
      <TabButton
        isActive={activeTab === 'sessions'}
        onClick={() => onTabChange('sessions')}
      >
        Sessions
      </TabButton>
      <TabButton
        isActive={activeTab === 'settings'}
        onClick={() => onTabChange('settings')}
      >
        Settings
      </TabButton>
      <TabButton
        isActive={activeTab === 'logs'}
        onClick={() => onTabChange('logs')}
      >
        Logs
      </TabButton>
    </div>
  </div>
)

export const ModelListItem = ({ model, isActive, onSelect }) => (
  <div
    className={`chat_list ${isActive ? 'active_chat' : ''}`}
    data-model={model.name}
    onClick={() => onSelect(model.name)}
    style={{ cursor: 'pointer' }}
  >
    <div className="chat_people">
      <div className="chat_img">
        <img src="https://ptetutorials.com/images/user-profile.png" alt={model.name} />
      </div>
      <div className="chat_ib">
        <h5>{model.name} <span className="chat_date">Model</span></h5>
        <p>{model.address}:{model.port}</p>
      </div>
    </div>
  </div>
)

export const ModelsList = ({ models, currentModel, onModelSelect }) => (
  <div className="inbox_chat scroll">
    {models.map((model) => (
      <ModelListItem
        key={model.name}
        model={model}
        isActive={currentModel === model.name}
        onSelect={onModelSelect}
      />
    ))}
  </div>
)