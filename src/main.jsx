import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GlobalStyles } from './Styles/globalStyles'
import AppRoutes from './routes'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <GlobalStyles />
        <AppRoutes />
        <ToastContainer />
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)
