import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Routes from './routes'
import { NotificationProvider } from './components/notifications/NotificationContext'
import { ToastProvider } from './components/notifications/ToastContext'
import ToastContainer from './components/notifications/ToastContainer'
import { AuthProvider } from './components/auth/AuthContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NotificationProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Navbar />
            <main className="flex-1">
              <Routes />
            </main>
            <Footer />
            <ToastContainer />
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </NotificationProvider>
  </StrictMode>,
)