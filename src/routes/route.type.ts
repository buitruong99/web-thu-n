export interface Route {
  path: string;
  component: () => Promise<{ default: () => HTMLElement | null }>;
  title?: string;
}
