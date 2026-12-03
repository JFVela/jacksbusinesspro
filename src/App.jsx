import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

// Layout (crea estos archivos dentro de src/components/layout/)
import Topbar from '@/components/layout/Topbar'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

// Páginas (crea estos archivos dentro de src/pages/)
import HomePage from '@/pages/HomePage'
import NosotrosPage from '@/pages/NosotrosPage'
import AcademiaPage from '@/pages/AcademiaPage'
import ProgramaDetallePage from '@/pages/ProgramaDetallePage'
import AudacesPage from '@/pages/AudacesPage'
import ContactoPage from '@/pages/ContactoPage'

import PrivacidadPage from './pages/PrivacidadPage';
import TerminosPage from './pages/TerminosPage';
import LibroReclamacionesPage from './pages/LibroReclamacionesPage';

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      <Topbar />
      <Navbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nosotros" element={<NosotrosPage />} />
          <Route path="/academia" element={<AcademiaPage />} />
          <Route path="/academia/:slug" element={<ProgramaDetallePage />} />
          <Route path="/audaces" element={<AudacesPage />} />
          <Route path="/contacto" element={<ContactoPage />} />

          <Route path="/politicas-de-privacidad" element={<PrivacidadPage />} />
          <Route path="/terminos-y-condiciones" element={<TerminosPage />} />
          <Route path="/libro-de-reclamaciones" element={<LibroReclamacionesPage />} />

          {/* Cualquier ruta desconocida redirige al Inicio */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}