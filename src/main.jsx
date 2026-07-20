import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/authContext.jsx'
import { CartProvider } from 'react-use-cart'
createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <AuthProvider>
            <CartProvider>


                <App />
            </CartProvider>
        </AuthProvider>
    </BrowserRouter>
)
