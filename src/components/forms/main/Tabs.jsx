import React from 'react'
import { useChatContext } from '../../../contexts/ChatContext'
import Session from './tabs/Session'
import Settings from './tabs/Settings'
import Logs from './tabs/Logs'
import { SelectorsRow, TabNavigation, ModelsList } from './tabs/tabs-components/TabsHeaderComponents'

const Tabs = () => {
  const { sideBarTab, changeSideBarTab, currentModel, changeModel, models, prompts, currentPrompt, changePrompt } = useChatContext()

  const handleModelSelect = (modelName) => {
    changeModel(modelName)
  }

  const handlePromptSelect = (promptName) => {
    changePrompt(promptName)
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
          <ModelsList
            models={models}
            currentModel={currentModel}
            onModelSelect={handleModelSelect}
          />
        )
    }
  }

  return (
    <>
      <SelectorsRow
        models={models}
        prompts={prompts}
        currentModel={currentModel}
        currentPrompt={currentPrompt}
        onModelSelect={handleModelSelect}
        onPromptSelect={handlePromptSelect}
      />

      <TabNavigation
        activeTab={sideBarTab}
        onTabChange={handleTabChange}
      />

      <div className="tab-content">
        {renderTabContent()}
      </div>
    </>
  )
}

export default Tabs