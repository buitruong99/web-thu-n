import { Route } from './route.type';

export async function renderPage(route: Route): Promise<void> {
  const app = document.getElementById('app');
  if (!app) return;

  try {
    const module = await route.component();
    
    // Clear app
    app.innerHTML = '';
    
    // Render page - page function return HTMLElement giống React
    const pageElement = module.default();
    
    if (pageElement && pageElement instanceof HTMLElement) {
      app.appendChild(pageElement);
    }
    
    // Update page title
    if (route.title) {
      document.title = route.title;
    }
  } catch (error) {
    console.error('Error loading route:', error);
    if (app) {
      app.innerHTML = '<h1>Error loading page</h1>';
    }
  }
}
