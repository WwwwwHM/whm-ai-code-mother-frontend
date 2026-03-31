/// <reference types="vite/client" />

// Some editors may require an explicit shim for `*.vue` module resolution.
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, any>
  export default component
}

