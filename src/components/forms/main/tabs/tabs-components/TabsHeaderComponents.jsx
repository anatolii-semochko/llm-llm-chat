import React from 'react'

export const ModelSelector = ({ currentModel, onModelSelect }) => (
  <select
    id="model-select"
    className="form-select form-select-sm"
    value={currentModel || 'local'}
    onChange={(e) => onModelSelect(e.target.value)}
  >
    <option value="local">Local LLM</option>
    <option value="openai">OpenAI</option>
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

export const SelectorsRow = ({ prompts, currentModel, currentPrompt, onModelSelect, onPromptSelect }) => (
  <div className="selectors-row p-3">
    <div className="row">
      <div className="col-6">
        <ModelSelector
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
