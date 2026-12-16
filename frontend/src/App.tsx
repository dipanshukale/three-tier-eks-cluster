import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './styles/index.css'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { ShopPage } from './pages/ShopPage'
import { ProductPage } from './pages/ProductPage'
import { JourneyPage } from './pages/JourneyPage'
import { QualityPage, TracePage, CartPage } from './pages/InfoPages'
import { PortalPage } from './pages/PortalPage'
import { AuthPage } from './pages/AuthPage'
import type { ReactNode } from 'react'

function ProtectedRoute({ children }: { children: ReactNode }) {
  const token = localStorage.getItem('dairyflow_token')
  if (!token) {
    window.location.replace('/login')
    return null
  }
  return children
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/portal" element={<ProtectedRoute><PortalPage /></ProtectedRoute>} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/quality" element={<QualityPage />} />
              <Route path="/trace" element={<TracePage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
