import React from 'react'
import { InputForm } from '../../../../common/FormElements'
import Popup from '../../../../common/Popup'

export const SectionHeader = ({ title, onAdd }) => (
  <div className="d-flex justify-content-between align-items-center mb-2">
    <h6 className="mb-0">{title}</h6>
    <button
      className="btn btn-sm btn-outline-primary"
      onClick={() => {
        console.log('Button + clicked for:', title, typeof onAdd)
        onAdd && onAdd()
      }}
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

export const ModelsList = ({ models, onAdd, onEdit, onDelete }) => (
  <div className="mb-4">
    <SectionHeader title="Models" onAdd={onAdd} />
    <hr className="mt-0 mb-2" />

    {models.length === 0 ? (
      <EmptyMessage message="No models configured" />
    ) : (
      models.map((model) => (
        <ItemRow
          key={model.name}
          name={model.name}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))
    )}
  </div>
)

export const PromptsList = ({ prompts, onAdd, onEdit, onDelete }) => (
  <div className="mb-4">
    <SectionHeader title="Prompts" onAdd={onAdd} />
    <hr className="mt-0 mb-2" />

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

export const ModelForm = ({ formData, onChange, isEditing }) => (
  <div>
    <InputForm
      label="Model Name"
      value={formData.modelName}
      onChange={(e) => onChange({ ...formData, modelName: e.target.value })}
      disabled={!!isEditing}
      required
    />
    <InputForm
      label="IP Address"
      value={formData.address}
      onChange={(e) => onChange({ ...formData, address: e.target.value })}
      placeholder="e.g., 127.0.0.1"
    />
    <InputForm
      label="Port"
      value={formData.port}
      onChange={(e) => onChange({ ...formData, port: e.target.value })}
      placeholder="e.g., 8080"
    />
    <InputForm
      type="password"
      label="API Key"
      value={formData.apiKey}
      onChange={(e) => onChange({ ...formData, apiKey: e.target.value })}
      placeholder="Enter API key"
    />
  </div>
)

export const PromptForm = ({ formData, onChange, isEditing }) => (
  <div>
    <InputForm
      label="Prompt Name"
      value={formData.promptName}
      onChange={(e) => onChange({ ...formData, promptName: e.target.value })}
      disabled={!!isEditing}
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

export const ModelFormPopup = ({
  show,
  onClose,
  onSave,
  formData,
  onChange,
  isEditing
}) => {
  console.log('ModelFormPopup render:', { show, isEditing })
  if (!show) return null

  return (
    <Popup
      isOpen={true}
      title={isEditing ? 'Edit Model' : 'Add Model'}
      width="medium"
      onClose={onClose}
      buttonClose={{
        title: 'Cancel',
        callback: onClose
      }}
      buttons={[{
        title: 'Save',
        callback: onSave
      }]}
      body={
        <ModelForm
          formData={formData}
          onChange={onChange}
          isEditing={isEditing}
        />
      }
    />
  )
}

export const PromptFormPopup = ({
  show,
  onClose,
  onSave,
  formData,
  onChange,
  isEditing
}) => {
  console.log('PromptFormPopup render:', { show, isEditing })
  if (!show) return null

  return (
    <Popup
      isOpen={true}
      title={isEditing ? 'Edit Prompt' : 'Add Prompt'}
      width="large"
      onClose={onClose}
      buttonClose={{
        title: 'Cancel',
        callback: onClose
      }}
      buttons={[{
        title: 'Save',
        callback: onSave
      }]}
      body={
        <PromptForm
          formData={formData}
          onChange={onChange}
          isEditing={isEditing}
        />
      }
    />
  )
}