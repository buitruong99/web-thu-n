import { isAuthenticated } from "@/context";
import { Route } from "./route.type";

let listRouter: Route[] = [];

const setupRoutes = (): void => {
    listRouter = [
     { 
        path: '/',
        component: () => import('../pages/home'),
        title: 'Home'
     }, {
        path: '/login',
        component: () => import('../pages/login'),
        title: 'Login'
     },
     {   path: '/about',
        component: () => import('../pages/about'),
        title: 'About',
      },
      {
        path: '/form-example',
        component: () => import('../pages/form-example'),
        title: 'Form Example',
      },
    ]
}
    
const handleRoute = async () => {
    let path = window.location.pathname;

    if( !isAuthenticated() && path !== '/login'){
        path = '/login';
        window.history.pushState({}, '', path)
    }
    const route = listRouter.find(r => r.path === path);

    const app = document.getElementById('app');
    if (!app) return;

    try{
        app.innerHTML =  '';
        const module =  await route?.component();
        app.appendChild(module?.default() || document.createElement('div'));
    } catch(error){
        app.innerHTML = '<h1>Error loading page</h1>';
    }
  
    
}

const setupNavigation = () => {
    window.addEventListener('popstate', () => {
        handleRoute();
    });
    handleRoute()
}

export const initRouterTest = () => {
    setupRoutes();
   setupNavigation();
}

export const navigateToNew = (path: string) => {
window.history.pushState({}, '', path);
handleRoute();
};