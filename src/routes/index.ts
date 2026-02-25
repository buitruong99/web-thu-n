import { Route } from './route.type';
import { renderPage } from './route.utils';

// State
let routes: Route[] = [];
let currentRoute: Route | null = null;

// Setup routes
function setupRoutes(): void {
  routes = [
    {
      path: '/login',
      component: () => import('../pages/login'),
      title: 'Đăng Nhập',
    },
    {
      path: '/',
      component: () => import('../pages/home'),
      title: 'Home',
    },
    {
      path: '/about',
      component: () => import('../pages/about'),
      title: 'About',
    },
    {
      path: '/form-example',
      component: () => import('../pages/form-example'),
      title: 'Form Example',
    },
    {
      path: '/components-example',
      component: () => import('../pages/form-example'),
      title: 'Components Example',
    },
    {
      path: '/user-profile',
      component: () => import('../pages/form-example'),
      title: 'User Profile',
    },
    // Add more routes here
  ];
}

import { isAuthenticated } from '@/context/app.context';

// Check if user is logged in
function isLoggedIn(): boolean {
  return isAuthenticated();
}

// Handle route change
async function handleRoute(): Promise<void> {
  const path = window.location.pathname;
  let route = routes.find(r => r.path === path);

  // If no route found, default to login
  if (!route) {
    route = routes.find(r => r.path === '/login') || routes[0];
  }

  // Protect routes (redirect to login if not logged in)
  // Allow access to login page
  if (path !== '/login' && !isLoggedIn()) {
    route = routes.find(r => r.path === '/login') || routes[0];
    window.history.replaceState({}, '', '/login');
  }

  // If already on login page and logged in, redirect to home
  if (path === '/login' && isLoggedIn()) {
    route = routes.find(r => r.path === '/') || routes[1];
    window.history.replaceState({}, '', '/');
  }

  if (route && route !== currentRoute) {
    currentRoute = route;
    await renderPage(route);
  }
}

// Setup navigation listeners
function setupNavigation(): void {
  // Handle browser back/forward
  window.addEventListener('popstate', () => {
    handleRoute();
  });

  // Handle initial load
  handleRoute();
}

// Initialize router
export function initRouter(): void {
  setupRoutes();
  setupNavigation();
}

// Navigate to path
export function navigateTo(path: string): void {
  window.history.pushState({}, '', path);
  handleRoute();
}

// Get current route
export function getCurrentRoute(): Route | null {
  return currentRoute;
}

// Legacy Router class for backward compatibility
export class Router {
  constructor() {
    initRouter();
  }

  public init(): void {
    handleRoute();
  }

  public navigate(path: string): void {
    navigateTo(path);
  }
}
