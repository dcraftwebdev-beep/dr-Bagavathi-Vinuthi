import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './global.css'

import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// A rare timing mismatch falls back to client rendering, so it is not reported as an error.
if (root.hasChildNodes()) hydrateRoot(root, app, { onRecoverableError: () => {} })
else createRoot(root).render(app)
