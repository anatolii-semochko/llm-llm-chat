import { v4 as uuidv4 } from 'uuid';
import localStorage from './localStorage.js';
import cookies from './cookies.js';

class SessionManager {
  constructor() {
    this.currentSessionId = null;
    this.loadCurrentSession();
  }

  loadCurrentSession() {
    this.currentSessionId = cookies.getSessionId();
  }

  generateSessionId() {
    return uuidv4();
  }

  getCurrentSession() {
    return this.currentSessionId;
  }

  createNewSession() {
    // Cleanup old data before creating new session
    localStorage.cleanupOldData();

    // Generate new session ID
    const newSessionId = this.generateSessionId();

    // Set current session
    this.currentSessionId = newSessionId;
    cookies.setSessionId(newSessionId);

    // Create session entry
    const sessionData = {
      request: 'New chat session',
      response: 'Session started',
      datetime: new Date().toISOString()
    };

    localStorage.addSession(newSessionId, sessionData);

    return newSessionId;
  }

  updateSessionSummary(sessionId, requestSummary, responseSummary) {
    const sessions = localStorage.getSessions();
    if (sessions[sessionId]) {
      sessions[sessionId] = {
        ...sessions[sessionId],
        request: requestSummary,
        response: responseSummary,
        datetime: new Date().toISOString()
      };
      localStorage.setSessions(sessions);
    }
  }

  addMessage(message) {
    // Ensure we have a current session
    if (!this.currentSessionId) {
      this.createNewSession();
    }

    // Add message to localStorage
    const messageWithSession = {
      ...message,
      sessionId: this.currentSessionId
    };

    localStorage.addChatMessage(messageWithSession);

    return messageWithSession;
  }

  addLogEntry(logEntry) {
    const logWithSession = {
      ...logEntry,
      sessionId: this.currentSessionId || 'unknown'
    };

    localStorage.addLog(logWithSession);
    return logWithSession;
  }

  switchToSession(sessionId) {
    this.currentSessionId = sessionId;
    cookies.setSessionId(sessionId);
  }

  clearCurrentSession() {
    this.currentSessionId = null;
    cookies.setSessionId(null);
  }

  getSessionMessages(sessionId) {
    const allMessages = localStorage.getChat();
    return allMessages.filter(message => message.sessionId === sessionId);
  }

  getCurrentSessionMessages() {
    if (!this.currentSessionId) return [];
    return this.getSessionMessages(this.currentSessionId);
  }

  getAllSessions() {
    return localStorage.getSessions();
  }

  deleteSession(sessionId) {
    // Remove session
    const sessions = localStorage.getSessions();
    if (sessions[sessionId]) {
      delete sessions[sessionId];
      localStorage.setSessions(sessions);
    }

    // Remove messages for this session
    const allMessages = localStorage.getChat();
    const filteredMessages = allMessages.filter(message => message.sessionId !== sessionId);
    localStorage.setChat(filteredMessages);

    // Remove logs for this session
    const allLogs = localStorage.getLogs();
    const filteredLogs = allLogs.filter(log => log.sessionId !== sessionId);
    localStorage.setLogs(filteredLogs);

    // If this was the current session, clear it
    if (this.currentSessionId === sessionId) {
      this.clearCurrentSession();
    }
  }

  // Get recent sessions for sidebar
  getRecentSessions(limit = 10) {
    const sessions = this.getAllSessions();
    const sessionEntries = Object.entries(sessions);

    // Sort by datetime descending
    sessionEntries.sort(([,a], [,b]) => new Date(b.datetime) - new Date(a.datetime));

    // Return limited results
    return sessionEntries.slice(0, limit).map(([sessionId, data]) => ({
      sessionId,
      ...data
    }));
  }
}

export default new SessionManager();