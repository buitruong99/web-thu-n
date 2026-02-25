/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_APP_NAME?: string;
  readonly VITE_APP_VERSION?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// Declare module for HTML imports with ?raw
// ?raw = import file như string thay vì module
declare module '*.html?raw' {
  const content: string;
  export default content;
}

// Declare module for HTML imports (fallback)
declare module '*.html' {
  const content: string;
  export default content;
}
