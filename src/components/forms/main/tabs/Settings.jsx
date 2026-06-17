import React, { useState } from 'react'
import { useChatContext } from '../../../../contexts/ChatContext'
import { PromptsList, PromptFormPopup } from './tabs-components/SettingsComponents'

const Settings = () => {
  const { prompts, addPrompt, updatePrompt, deletePrompt } = useChatContext()
  const [showPromptForm, setShowPromptForm] = useState(false)
  const [editingPrompt, setEditingPrompt] = useState(null)
  const [promptForm, setPromptForm] = useState({ promptName: '', prompt: '', contexts: '' })

  const handleAddPrompt = () => {
    setEditingPrompt(null)
    setPromptForm({ promptName: '', prompt: '', contexts: '' })
    setShowPromptForm(true)
  }

  const handleEditPrompt = (promptName) => {
    const prompt = prompts.find(p => p.name === promptName)
    setEditingPrompt(promptName)
    setPromptForm({
      promptName,
      prompt: prompt.prompt || '',
      contexts: prompt.contexts || '',
    })
    setShowPromptForm(true)
  }

  const handleDeletePrompt = (promptName) => {
    if (window.confirm(`Delete prompt "${promptName}"?`)) {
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
      contexts: promptForm.contexts,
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
        <PromptsList
          prompts={prompts}
          onAdd={handleAddPrompt}
          onEdit={handleEditPrompt}
          onDelete={handleDeletePrompt}
        />
      </div>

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
