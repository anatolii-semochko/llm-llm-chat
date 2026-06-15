class LocalStorageService {
  constructor() {
    this.isAvailable = this.checkAvailability();
  }

  checkAvailability() {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  }

  // Chat messages
  getChat() {
    if (!this.isAvailable) return [];
    try {
      return JSON.parse(localStorage.getItem('chat') || '[]');
    } catch (e) {
      return [];
    }
  }

  setChat(messages) {
    if (!this.isAvailable) return;
    try {
      localStorage.setItem('chat', JSON.stringify(messages));
    } catch (e) {
      console.error('Failed to save chat messages:', e);
    }
  }

  addChatMessage(message) {
    const messages = this.getChat();
    messages.push({
      ...message,
      datetime: new Date().toISOString()
    });

    // Limit messages count
    const maxMessages = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_MESSAGES || '100');
    if (messages.length > maxMessages) {
      messages.splice(0, messages.length - maxMessages);
    }

    this.setChat(messages);
  }

  // Sessions
  getSessions() {
    if (!this.isAvailable) return {};
    try {
      return JSON.parse(localStorage.getItem('sessions') || '{}');
    } catch (e) {
      return {};
    }
  }

  setSessions(sessions) {
    if (!this.isAvailable) return;
    try {
      localStorage.setItem('sessions', JSON.stringify(sessions));
    } catch (e) {
      console.error('Failed to save sessions:', e);
    }
  }

  addSession(sessionId, sessionData) {
    const sessions = this.getSessions();
    sessions[sessionId] = {
      ...sessionData,
      datetime: new Date().toISOString()
    };

    // Limit sessions count
    const maxSessions = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_SESSIONS || '100');
    const sessionKeys = Object.keys(sessions);
    if (sessionKeys.length > maxSessions) {
      const sortedKeys = sessionKeys.sort((a, b) =>
        new Date(sessions[b].datetime) - new Date(sessions[a].datetime)
      );
      const keysToKeep = sortedKeys.slice(0, maxSessions);
      const newSessions = {};
      keysToKeep.forEach(key => {
        newSessions[key] = sessions[key];
      });
      this.setSessions(newSessions);
    } else {
      this.setSessions(sessions);
    }
  }

  // Logs
  getLogs() {
    if (!this.isAvailable) return [];
    try {
      return JSON.parse(localStorage.getItem('logs') || '[]');
    } catch (e) {
      return [];
    }
  }

  setLogs(logs) {
    if (!this.isAvailable) return;
    try {
      localStorage.setItem('logs', JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to save logs:', e);
    }
  }

  addLog(logEntry) {
    const logs = this.getLogs();
    logs.push({
      ...logEntry,
      datetime: new Date().toISOString()
    });

    // Limit logs count
    const maxLogs = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_LOGS || '100');
    if (logs.length > maxLogs) {
      logs.splice(0, logs.length - maxLogs);
    }

    this.setLogs(logs);
  }

  // Models
  getModels() {
    if (!this.isAvailable) return [];
    try {
      const modelsObj = JSON.parse(localStorage.getItem('models') || '{}');
      return Object.keys(modelsObj).map(key => ({
        name: key,
        ...modelsObj[key]
      }));
    } catch (e) {
      return [];
    }
  }

  setModels(models) {
    if (!this.isAvailable) return;
    try {
      const modelsObj = {};
      models.forEach(model => {
        const { name, ...data } = model;
        modelsObj[name] = data;
      });
      localStorage.setItem('models', JSON.stringify(modelsObj));
    } catch (e) {
      console.error('Failed to save models:', e);
    }
  }

  addModel(modelData) {
    const models = this.getModels();
    models.push(modelData);
    this.setModels(models);
    return models;
  }

  updateModel(modelName, modelData) {
    const models = this.getModels();
    const index = models.findIndex(m => m.name === modelName);
    if (index !== -1) {
      models[index] = modelData;
      this.setModels(models);
    }
    return models;
  }

  deleteModel(modelName) {
    const models = this.getModels();
    const filteredModels = models.filter(m => m.name !== modelName);
    this.setModels(filteredModels);
    return filteredModels;
  }

  // Prompts
  getPrompts() {
    if (!this.isAvailable) return [];
    try {
      const promptsObj = JSON.parse(localStorage.getItem('prompts') || '{}');
      return Object.keys(promptsObj).map(key => ({
        name: key,
        ...promptsObj[key]
      }));
    } catch (e) {
      return [];
    }
  }

  setPrompts(prompts) {
    if (!this.isAvailable) return;
    try {
      const promptsObj = {};
      prompts.forEach(prompt => {
        const { name, ...data } = prompt;
        promptsObj[name] = data;
      });
      localStorage.setItem('prompts', JSON.stringify(promptsObj));
    } catch (e) {
      console.error('Failed to save prompts:', e);
    }
  }

  addPrompt(promptData) {
    const prompts = this.getPrompts();
    prompts.push(promptData);
    this.setPrompts(prompts);
    return prompts;
  }

  updatePrompt(promptName, promptData) {
    const prompts = this.getPrompts();
    const index = prompts.findIndex(p => p.name === promptName);
    if (index !== -1) {
      prompts[index] = promptData;
      this.setPrompts(prompts);
    }
    return prompts;
  }

  deletePrompt(promptName) {
    const prompts = this.getPrompts();
    const filteredPrompts = prompts.filter(p => p.name !== promptName);
    this.setPrompts(filteredPrompts);
    return filteredPrompts;
  }

  // Cleanup methods
  cleanupOldData() {
    const maxMessages = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_MESSAGES || '100');
    const maxSessions = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_SESSIONS || '100');
    const maxLogs = parseInt(import.meta.env.VITE_CHAT_LOG_NUMBER_LOGS || '100');

    // Cleanup messages
    const messages = this.getChat();
    if (messages.length > maxMessages) {
      const cleanedMessages = messages.slice(-maxMessages);
      this.setChat(cleanedMessages);
    }

    // Cleanup sessions
    const sessions = this.getSessions();
    const sessionKeys = Object.keys(sessions);
    if (sessionKeys.length > maxSessions) {
      const sortedKeys = sessionKeys.sort((a, b) =>
        new Date(sessions[b].datetime) - new Date(sessions[a].datetime)
      );
      const keysToKeep = sortedKeys.slice(0, maxSessions);
      const cleanedSessions = {};
      keysToKeep.forEach(key => {
        cleanedSessions[key] = sessions[key];
      });
      this.setSessions(cleanedSessions);
    }

    // Cleanup logs
    const logs = this.getLogs();
    if (logs.length > maxLogs) {
      const cleanedLogs = logs.slice(-maxLogs);
      this.setLogs(cleanedLogs);
    }
  }

  // Clear all data
  clear() {
    if (!this.isAvailable) return;
    ['chat', 'sessions', 'logs', 'models', 'prompts'].forEach(key => {
      localStorage.removeItem(key);
    });
  }
}

export default new LocalStorageService();