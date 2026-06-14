import React, { useState } from 'react'
import { useChatContext } from '../../../../contexts/ChatContext'
import { ModelsList, PromptsList, ModelFormPopup, PromptFormPopup } from './tabs-components/SettingsComponents'

const Settings = () => {
  const { models, addModel, updateModel, deleteModel, prompts, addPrompt, updatePrompt, deletePrompt } = useChatContext()
  const [showModelForm, setShowModelForm] = useState(false)
  const [showPromptForm, setShowPromptForm] = useState(false)
  const [editingModel, setEditingModel] = useState(null)
  const [editingPrompt, setEditingPrompt] = useState(null)
  const [modelForm, setModelForm] = useState({
    modelName: '',
    address: '',
    port: '',
    apiKey: ''
  })
  const [promptForm, setPromptForm] = useState({
    promptName: '',
    prompt: '',
    contexts: ''
  })

  const handleAddModel = () => {
    setEditingModel(null)
    setModelForm({
      modelName: '',
      address: '',
      port: '',
      apiKey: ''
    })
    setShowModelForm(true)
  }

  const handleEditModel = (modelName) => {
    const model = models.find(m => m.name === modelName)
    setEditingModel(modelName)
    setModelForm({
      modelName: modelName,
      address: model.address || '',
      port: model.port || '',
      apiKey: model.apiKey || ''
    })
    setShowModelForm(true)
  }

  const handleDeleteModel = (modelName) => {
    if (window.confirm(`Are you sure you want to delete model "${modelName}"?`)) {
      deleteModel(modelName)
    }
  }

  const handleSaveModel = () => {
    if (!modelForm.modelName.trim()) {
      alert('Model name is required')
      return
    }

    const modelData = {
      name: modelForm.modelName,
      address: modelForm.address,
      port: modelForm.port,
      apiKey: modelForm.apiKey
    }

    if (editingModel) {
      updateModel(editingModel, modelData)
    } else {
      addModel(modelData)
    }

    setShowModelForm(false)
  }

  const handleAddPrompt = () => {
    setEditingPrompt(null)
    setPromptForm({
      promptName: '',
      prompt: '',
      contexts: ''
    })
    setShowPromptForm(true)
  }

  const handleEditPrompt = (promptName) => {
    const prompt = prompts.find(p => p.name === promptName)
    setEditingPrompt(promptName)
    setPromptForm({
      promptName: promptName,
      prompt: prompt.prompt || '',
      contexts: prompt.contexts || ''
    })
    setShowPromptForm(true)
  }

  const handleDeletePrompt = (promptName) => {
    if (window.confirm(`Are you sure you want to delete prompt "${promptName}"?`)) {
      deletePrompt(promptName)
    }
  }

  const handleSavePrompt = () => {
    if (!promptForm.promptName.trim()) {
      alert('Prompt name is required')
      return
    }

    const promptData = {
      name: promptForm.promptName,
      prompt: promptForm.prompt,
      contexts: promptForm.contexts
    }

    if (editingPrompt) {
      updatePrompt(editingPrompt, promptData)
    } else {
      addPrompt(promptData)
    }

    setShowPromptForm(false)
  }

  return (
    <div className="inbox_chat scroll">
      <div className="p-3">
        <ModelsList
          models={models}
          onAdd={handleAddModel}
          onEdit={handleEditModel}
          onDelete={handleDeleteModel}
        />
        <hr className="mt-0 mb-3" />
        <PromptsList
          prompts={prompts}
          onAdd={handleAddPrompt}
          onEdit={handleEditPrompt}
          onDelete={handleDeletePrompt}
        />
      </div>

      <ModelFormPopup
        show={showModelForm}
        onClose={() => setShowModelForm(false)}
        onSave={handleSaveModel}
        formData={modelForm}
        onChange={setModelForm}
        isEditing={editingModel}
      />

      <PromptFormPopup
        show={showPromptForm}
        onClose={() => setShowPromptForm(false)}
        onSave={handleSavePrompt}
        formData={promptForm}
        onChange={setPromptForm}
        isEditing={editingPrompt}
      />
    </div>
  )
}

export default Settings