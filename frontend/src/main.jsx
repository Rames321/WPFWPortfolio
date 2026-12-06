import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import GebruikerProvider from './context/GebruikerProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GebruikerProvider>
        <App />
      </GebruikerProvider>
    </BrowserRouter>
  </StrictMode>,
)
