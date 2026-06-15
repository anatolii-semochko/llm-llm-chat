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
  const [currentModel, setCurrentModel] = useState('gpt-3.5');
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const [sessions, setSessions] = useState({});
  const [sideBarTab, setSideBarTab] = useState('models');
  const [models, setModels] = useState([]);
  const [prompts, setPrompts] = useState([]);

  // Initialize context from storage
  useEffect(() => {
    // Load from cookies
    setCurrentSessionId(cookies.getSessionId());
    setCurrentModel(cookies.getCurrentModel());
    setCurrentPrompt(cookies.getCurrentPrompt());
    setSideBarTab(cookies.getSideBarTab());

    // Load sessions
    setSessions(localStorage.getSessions());

    // Load models and prompts
    setModels(localStorage.getModels());
    setPrompts(localStorage.getPrompts());

    // Load messages for current session
    const sessionId = cookies.getSessionId();
    if (sessionId) {
      const sessionMessages = sessionManager.getSessionMessages(sessionId);
      setMessages(sessionMessages);
    }
  }, []);

  // Update cookies when state changes
  useEffect(() => {
    cookies.setSessionId(currentSessionId);
  }, [currentSessionId]);

  useEffect(() => {
    cookies.setCurrentModel(currentModel);
  }, [currentModel]);

  useEffect(() => {
    cookies.setCurrentPrompt(currentPrompt);
  }, [currentPrompt]);

  useEffect(() => {
    cookies.setSideBarTab(sideBarTab);
  }, [sideBarTab]);

  const startNewChat = () => {
    // Create new session
    const newSessionId = sessionManager.createNewSession();

    // Update state
    setCurrentSessionId(newSessionId);
    setMessages([]);

    // Update sessions list
    setSessions(localStorage.getSessions());

    return newSessionId;
  };

  const switchToSession = (sessionId) => {
    // Switch session
    sessionManager.switchToSession(sessionId);

    // Load messages for this session
    const sessionMessages = sessionManager.getSessionMessages(sessionId);

    // Update state
    setCurrentSessionId(sessionId);
    setMessages(sessionMessages);
  };

  const addMessage = (messageData) => {
    // Ensure we have a session
    let sessionId = currentSessionId;
    if (!sessionId) {
      sessionId = sessionManager.createNewSession();
      setCurrentSessionId(sessionId);
    }

    // Create message object
    const message = {
      type: messageData.type,
      text: messageData.text,
      datetime: new Date().toISOString(),
      model: currentModel,
      prompt: currentPrompt,
      sessionId: sessionId
    };

    // Add to session manager
    const savedMessage = sessionManager.addMessage(message);

    // Update local state
    setMessages(prev => [...prev, savedMessage]);

    // Update sessions list
    setSessions(localStorage.getSessions());

    return savedMessage;
  };

  const addLogEntry = (logData) => {
    const logEntry = {
      request: logData.request,
      response: logData.response,
      datetime: new Date().toISOString(),
      tokens: logData.tokens || 0,
      timeExecuting: logData.timeExecuting || 0
    };

    return sessionManager.addLogEntry(logEntry);
  };

  const updateSessionSummary = (sessionId, requestSummary, responseSummary) => {
    sessionManager.updateSessionSummary(sessionId, requestSummary, responseSummary);
    setSessions(localStorage.getSessions());
  };

  const deleteSession = (sessionId) => {
    sessionManager.deleteSession(sessionId);

    // Update sessions list
    setSessions(localStorage.getSessions());

    // If we deleted the current session, start a new one
    if (sessionId === currentSessionId) {
      startNewChat();
    }
  };

  const getRecentSessions = (limit = 10) => {
    return sessionManager.getRecentSessions(limit);
  };

  const changeModel = (modelName) => {
    setCurrentModel(modelName);
  };

  const changePrompt = (promptName) => {
    setCurrentPrompt(promptName);
  };

  const changeSideBarTab = (tab) => {
    setSideBarTab(tab);
  };

  // Clean up old data periodically
  const cleanupOldData = () => {
    localStorage.cleanupOldData();
    setSessions(localStorage.getSessions());
  };

  // Model management functions
  const addModel = (modelData) => {
    const updatedModels = localStorage.addModel(modelData);
    setModels(updatedModels);
  };

  const updateModel = (modelName, modelData) => {
    const updatedModels = localStorage.updateModel(modelName, modelData);
    setModels(updatedModels);
  };

  const deleteModel = (modelName) => {
    const updatedModels = localStorage.deleteModel(modelName);
    setModels(updatedModels);
  };

  // Prompt management functions
  const addPrompt = (promptData) => {
    const updatedPrompts = localStorage.addPrompt(promptData);
    setPrompts(updatedPrompts);
  };

  const updatePrompt = (promptName, promptData) => {
    const updatedPrompts = localStorage.updatePrompt(promptName, promptData);
    setPrompts(updatedPrompts);
  };

  const deletePrompt = (promptName) => {
    const updatedPrompts = localStorage.deletePrompt(promptName);
    setPrompts(updatedPrompts);
  };

  const value = {
    // State
    messages,
    currentSessionId,
    currentModel,
    currentPrompt,
    sessions,
    sideBarTab,
    models,
    prompts,

    // Actions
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
    addModel,
    updateModel,
    deleteModel,
    addPrompt,
    updatePrompt,
    deletePrompt
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};