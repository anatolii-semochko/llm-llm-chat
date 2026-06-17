import React from 'react'
import { useChatContext } from '../../../contexts/ChatContext'
import Session from './tabs/Session'
import Settings from './tabs/Settings'
import Logs from './tabs/Logs'
import { SelectorsRow, TabNavigation } from './tabs/tabs-components/TabsHeaderComponents'

const Tabs = () => {
  const { sideBarTab, changeSideBarTab, currentModel, changeModel, prompts, currentPrompt, changePrompt } = useChatContext()

  const renderTabContent = () => {
    switch (sideBarTab) {
      case 'settings':
        return <Settings />
      case 'logs':
        return <Logs />
      case 'sessions':
      default:
        return <Session />
    }
  }

  return (
    <>
      <SelectorsRow
        prompts={prompts}
        currentModel={currentModel}
        currentPrompt={currentPrompt}
        onModelSelect={changeModel}
        onPromptSelect={changePrompt}
      />

      <TabNavigation
        activeTab={sideBarTab}
        onTabChange={changeSideBarTab}
      />

      <div className="tab-content">
        {renderTabContent()}
      </div>
    </>
  )
}

export default Tabs
