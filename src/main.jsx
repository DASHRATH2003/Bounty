import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BountyProvider } from './context/BountyContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BountyProvider>
      <App />
    </BountyProvider>
  </StrictMode>,
)
