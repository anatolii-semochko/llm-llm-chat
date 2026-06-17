import React from 'react'
import { InputForm } from '../../../../common/FormElements'
import Popup from '../../../../common/Popup'

export const SectionHeader = ({ title, onAdd }) => (
  <div className="d-flex justify-content-between align-items-center mb-2">
    <h6 className="mb-0">{title}</h6>
    <button
      className="btn btn-sm btn-outline-primary"
      onClick={() => onAdd && onAdd()}
      title={`Add ${title.toLowerCase()}`}
    >
      <i className="fa fa-plus"></i>
    </button>
  </div>
)

export const EmptyMessage = ({ message }) => (
  <div className="text-muted text-center py-2">
    <small>{message}</small>
  </div>
)

export const ItemRow = ({ name, onEdit, onDelete }) => (
  <div className="d-flex justify-content-between align-items-center py-1">
    <span className="small">{name}</span>
    <div>
      <button
        className="btn btn-sm btn-outline-secondary me-1"
        onClick={() => onEdit(name)}
        title="Edit"
      >
        <i className="fa fa-edit" style={{ fontSize: '10px' }}></i>
      </button>
      <button
        className="btn btn-sm btn-outline-danger"
        onClick={() => onDelete(name)}
        title="Delete"
      >
        <i className="fa fa-times" style={{ fontSize: '10px' }}></i>
      </button>
    </div>
  </div>
)

export const PromptsList = ({ prompts, onAdd, onEdit, onDelete }) => (
  <div className="mb-2">
    <SectionHeader title="Prompts" onAdd={onAdd} />
    {prompts.length === 0 ? (
      <EmptyMessage message="No prompts configured" />
    ) : (
      prompts.map((prompt) => (
        <ItemRow
          key={prompt.name}
          name={prompt.name}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))
    )}
  </div>
)

export const PromptForm = ({ formData, onChange }) => (
  <div>
    <InputForm
      label="Prompt Name"
      value={formData.promptName}
      onChange={(e) => onChange({ ...formData, promptName: e.target.value })}
      required
    />
    <InputForm
      type="textarea"
      label="Prompt"
      value={formData.prompt}
      onChange={(e) => onChange({ ...formData, prompt: e.target.value })}
      placeholder="Enter your prompt here..."
      rows={6}
    />
    <InputForm
      type="textarea"
      label="Context"
      value={formData.contexts}
      onChange={(e) => onChange({ ...formData, contexts: e.target.value })}
      placeholder="Enter context information..."
      rows={4}
    />
  </div>
)

export const PromptFormPopup = ({ show, onClose, onSave, formData, onChange, isEditing }) => {
  if (!show) return null

  return (
    <Popup
      isOpen={true}
      title={isEditing ? 'Edit Prompt' : 'Add Prompt'}
      width="large"
      onClose={onClose}
      buttonClose={{ title: 'Cancel', callback: onClose }}
      buttons={[{ title: 'Save', callback: onSave }]}
      body={<PromptForm formData={formData} onChange={onChange} />}
    />
  )
}
