import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { EnquiryProvider } from './context/EnquiryContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <EnquiryProvider>
        <App />
      </EnquiryProvider>
    </CartProvider>
  </StrictMode>,
)
