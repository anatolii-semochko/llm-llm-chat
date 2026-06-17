import React, { createContext, useContext, useState, useEffect } from 'react';
import sessionManager from '../utils/sessionManager.js';
import localStorage from '../utils/localStorage.js';
import cookies from '../utils/cookies.js';

const ChatContext = createContext();

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [currentModel, setCurrentModel] = useState('local');
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [sessions, setSessions] = useState({});
  const [sideBarTab, setSideBarTab] = useState('sessions');
  const [prompts, setPrompts] = useState([]);

  useEffect(() => {
    const VALID_PROVIDERS = ['local', 'openai'];
    const savedModel = cookies.getCurrentModel();

    setCurrentSessionId(cookies.getSessionId());
    setCurrentModel(VALID_PROVIDERS.includes(savedModel) ? savedModel : 'local');
    setCurrentPrompt(cookies.getCurrentPrompt());
    setSideBarTab(cookies.getSideBarTab());
    setSessions(localStorage.getSessions());
    setPrompts(localStorage.getPrompts());

    const sessionId = cookies.getSessionId();
    if (sessionId) {
      setMessages(sessionManager.getSessionMessages(sessionId));
    }
  }, []);

  useEffect(() => { cookies.setSessionId(currentSessionId); }, [currentSessionId]);
  useEffect(() => { cookies.setCurrentModel(currentModel); }, [currentModel]);
  useEffect(() => { cookies.setCurrentPrompt(currentPrompt); }, [currentPrompt]);
  useEffect(() => { cookies.setSideBarTab(sideBarTab); }, [sideBarTab]);

  const startNewChat = () => {
    const newSessionId = sessionManager.createNewSession();
    setCurrentSessionId(newSessionId);
    setMessages([]);
    setSessions(localStorage.getSessions());
    return newSessionId;
  };

  const switchToSession = (sessionId) => {
    sessionManager.switchToSession(sessionId);
    setCurrentSessionId(sessionId);
    setMessages(sessionManager.getSessionMessages(sessionId));
  };

  const addMessage = (messageData) => {
    let sessionId = currentSessionId;
    if (!sessionId) {
      sessionId = sessionManager.createNewSession();
      setCurrentSessionId(sessionId);
    }

    const message = {
      type: messageData.type,
      text: messageData.text,
      datetime: new Date().toISOString(),
      model: currentModel,
      prompt: currentPrompt,
      sessionId,
    };

    const savedMessage = sessionManager.addMessage(message);
    setMessages(prev => [...prev, savedMessage]);
    setSessions(localStorage.getSessions());
    return savedMessage;
  };

  const addLogEntry = (logData) => {
    return sessionManager.addLogEntry({
      request: logData.request,
      response: logData.response,
      datetime: new Date().toISOString(),
      tokens: logData.tokens || 0,
      timeExecuting: logData.timeExecuting || 0,
    });
  };

  const updateSessionSummary = (sessionId, requestSummary, responseSummary) => {
    sessionManager.updateSessionSummary(sessionId, requestSummary, responseSummary);
    setSessions(localStorage.getSessions());
  };

  const deleteSession = (sessionId) => {
    sessionManager.deleteSession(sessionId);
    setSessions(localStorage.getSessions());
    if (sessionId === currentSessionId) startNewChat();
  };

  const getRecentSessions = (limit = 10) => sessionManager.getRecentSessions(limit);
  const changeModel = (provider) => setCurrentModel(provider);
  const changePrompt = (promptName) => setCurrentPrompt(promptName);
  const changeSideBarTab = (tab) => setSideBarTab(tab);

  const cleanupOldData = () => {
    localStorage.cleanupOldData();
    setSessions(localStorage.getSessions());
  };

  const addPrompt = (promptData) => setPrompts(localStorage.addPrompt(promptData));
  const updatePrompt = (promptName, promptData) => setPrompts(localStorage.updatePrompt(promptName, promptData));
  const deletePrompt = (promptName) => setPrompts(localStorage.deletePrompt(promptName));

  const value = {
    messages,
    currentSessionId,
    currentModel,
    currentPrompt,
    sessions,
    sideBarTab,
    prompts,
    startNewChat,
    switchToSession,
    addMessage,
    addLogEntry,
    updateSessionSummary,
    deleteSession,
    getRecentSessions,
    changeModel,
    changePrompt,
    changeSideBarTab,
    cleanupOldData,
    addPrompt,
    updatePrompt,
    deletePrompt,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};