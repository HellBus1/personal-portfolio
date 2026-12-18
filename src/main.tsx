import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { resolveClientRoutes } from './routes.client'
import './index.css'

async function mount() {
  const rootElement = document.getElementById('root')!
  const routes = await resolveClientRoutes(window.location.pathname)

  const tree = (
    <React.StrictMode>
      <App routes={routes} />
    </React.StrictMode>
  )

  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, tree)
  } else {
    ReactDOM.createRoot(rootElement).render(tree)
  }
}

void mount()
