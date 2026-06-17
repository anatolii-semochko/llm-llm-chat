class CookieService {
  constructor() {
    this.isAvailable = this.checkAvailability();
  }

  checkAvailability() {
    try {
      document.cookie = '__cookie_test__=test; SameSite=Lax';
      const available = document.cookie.indexOf('__cookie_test__=test') !== -1;
      document.cookie = '__cookie_test__=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      return available;
    } catch (e) {
      return false;
    }
  }

  set(name, value, days = 365) {
    if (!this.isAvailable) return;

    try {
      const expires = new Date();
      expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));

      document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    } catch (e) {
      console.error('Failed to set cookie:', e);
    }
  }

  get(name) {
    if (!this.isAvailable) return null;

    try {
      const nameEQ = name + '=';
      const cookies = document.cookie.split(';');

      for (let i = 0; i < cookies.length; i++) {
        let cookie = cookies[i];
        while (cookie.charAt(0) === ' ') {
          cookie = cookie.substring(1, cookie.length);
        }
        if (cookie.indexOf(nameEQ) === 0) {
          return decodeURIComponent(cookie.substring(nameEQ.length, cookie.length));
        }
      }
      return null;
    } catch (e) {
      console.error('Failed to get cookie:', e);
      return null;
    }
  }

  remove(name) {
    if (!this.isAvailable) return;

    try {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } catch (e) {
      console.error('Failed to remove cookie:', e);
    }
  }

  // Specific cookie methods based on requirements
  getSideBarTab() {
    return this.get('sideBarTab') || 'sessions';
  }

  setSideBarTab(tab) {
    this.set('sideBarTab', tab);
  }

  getSessionId() {
    const sessionId = this.get('sessionId');
    return sessionId === 'null' ? null : sessionId;
  }

  setSessionId(sessionId) {
    this.set('sessionId', sessionId || 'null');
  }

  getCurrentModel() {
    return this.get('model') || 'local';
  }

  setCurrentModel(model) {
    this.set('model', model);
  }

  getCurrentPrompt() {
    const prompt = this.get('prompt');
    return prompt === 'null' ? null : prompt;
  }

  setCurrentPrompt(prompt) {
    this.set('prompt', prompt || 'null');
  }

  // Clear all chat-related cookies
  clearAll() {
    this.remove('sideBarTab');
    this.remove('sessionId');
    this.remove('model');
    this.remove('prompt');
  }
}

export default new CookieService();