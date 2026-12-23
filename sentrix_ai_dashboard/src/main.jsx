import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthRoleProvider } from './context/AuthRoleContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthRoleProvider>
      <App />
    </AuthRoleProvider>
  </StrictMode>,
)
