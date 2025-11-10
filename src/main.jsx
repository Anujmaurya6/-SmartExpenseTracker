import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import { ExpenseProvider } from './context/ExpenseContext'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ExpenseProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ExpenseProvider>
  </React.StrictMode>
)
