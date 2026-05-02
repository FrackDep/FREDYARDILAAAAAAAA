import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './App.css'

// El signo '!' al final de getElementById asegura a TS que el elemento existe
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)