import { seedData } from './data.js';

const DATA_KEY = 'revora.workspace.v1';
const USERS_KEY = 'revora.users.v1';
const SETTINGS_KEY = 'revora.settings.v1';
const SESSION_KEY = 'revora.session.v1';
const CHAT_KEY = 'revora.chats.v1';

const copy = (value) => JSON.parse(JSON.stringify(value));
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : copy(fallback);
  } catch {
    return copy(fallback);
  }
};

export const store = {
  getData() {
    const value = read(DATA_KEY, seedData);
    const base = copy(seedData);
    return { ...base, ...value };
  },
  saveData(data) {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
  },
  resetData() {
    localStorage.setItem(DATA_KEY, JSON.stringify(seedData));
    return this.getData();
  },
  getUsers() { return read(USERS_KEY, []); },
  saveUsers(users) { localStorage.setItem(USERS_KEY, JSON.stringify(users)); },
  getSettings() { return read(SETTINGS_KEY, { theme: 'dark', company: 'Northstar Studio', workspace: 'Meu workspace', weeklyDigest: true, emailAlerts: true }); },
  saveSettings(settings) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); },
  getSession() { return read(SESSION_KEY, null); },
  setSession(session) { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); },
  clearSession() { localStorage.removeItem(SESSION_KEY); },
  getChats() { return read(CHAT_KEY, [{ id: 'chat-1', title: 'Visão geral da receita', messages: [] }]); },
  saveChats(chats) { localStorage.setItem(CHAT_KEY, JSON.stringify(chats)); },
};

