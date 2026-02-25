import { createContext, getContextValue, setContextValue, subscribeContext } from './context';

// User type
export interface User {
  id: string;
  username: string;
  email: string;
}

// App state type
export interface AppState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Initialize context
const CONTEXT_NAME = 'app';
createContext<AppState>(CONTEXT_NAME, {
  user: null,
  token: null,
  isAuthenticated: false,
});

// Get app state
export function getAppState(): AppState {
  return getContextValue<AppState>(CONTEXT_NAME) || {
    user: null,
    token: null,
    isAuthenticated: false,
  };
}

// Set user
export function setUser(user: User | null): void {
  const state = getAppState();
  setContextValue(CONTEXT_NAME, {
    ...state,
    user,
    isAuthenticated: !!user,
  });
}

// Set token
export function setToken(token: string | null): void {
  const state = getAppState();
  setContextValue(CONTEXT_NAME, {
    ...state,
    token,
    isAuthenticated: !!token,
  });
}

// Set auth (user + token)
export function setAuth(user: User, token: string): void {
  setContextValue(CONTEXT_NAME, {
    user,
    token,
    isAuthenticated: true,
  });
}

// Clear auth
export function clearAuth(): void {
  setContextValue(CONTEXT_NAME, {
    user: null,
    token: null,
    isAuthenticated: false,
  });
}

// Get user
export function getUser(): User | null {
  return getAppState().user;
}

// Get token
export function getToken(): string | null {
  return getAppState().token;
}

// Check if authenticated
export function isAuthenticated(): boolean {
  return getAppState().isAuthenticated;
}

// Subscribe to auth changes
export function subscribeAuth(callback: (state: AppState) => void): () => void {
  return subscribeContext<AppState>(CONTEXT_NAME, callback);
}
