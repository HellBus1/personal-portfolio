/// <reference types="vite/client" />

declare const __APP_VERSION__: string

declare module '*.mdx' {
  import { ComponentType } from 'react'
  const Component: ComponentType
  export default Component
}
