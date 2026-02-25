import { initServices } from './services';
import { setAuth } from './context/app.context';
import { createContext } from './context';
import { initRouterTest } from './routes/test';

// Initialize app
export function initApp(): void {
  // Initialize global services
  initServices();

  // Load auth state from localStorage to context
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  
  if (token && userStr) {
    try {
      const user = JSON.parse(userStr);
      setAuth(user, token);
      createContext('user', user);
      createContext('cardList', []);
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
    }
  }

  // Initialize router
  // initRouter();
  initRouterTest();
}

// Legacy App class for backward compatibility
export class App {
  public init(): void {
    initApp();
  }
}
