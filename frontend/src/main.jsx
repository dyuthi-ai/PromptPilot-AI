import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Toaster
  position="top-right"
  toastOptions={{
    duration: 3000,
    style: {
      background: "#0f172a",
      color: "#fff",
      border: "1px solid #06b6d4",
      padding: "16px",
      borderRadius: "12px",
    },

    success: {
      iconTheme: {
        primary: "#22c55e",
        secondary: "#fff",
      },
    },

    error: {
      iconTheme: {
        primary: "#ef4444",
        secondary: "#fff",
      },
    },
  }}
/>
    <App />
  </StrictMode>,
)
