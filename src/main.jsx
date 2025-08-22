import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // 👈 Aquí importas los estilos con Tailwind
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
