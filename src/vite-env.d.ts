/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Base URL of the xstore backend API (Laravel + Sanctum), e.g.
   * "https://xstore.example.com". No trailing slash needed.
   * Defaults to http://localhost:8000 for local dev against xstore-web.
   */
  readonly VITE_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
