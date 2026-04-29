import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Services from '../pages/Services'
import About from '../pages/About'
import Contact from '../pages/Contact'
import ClientPortal from '../pages/ClientPortal'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/servicios" element={<Services />} />
      <Route path="/sobre-mi" element={<About />} />
      <Route path="/contacto" element={<Contact />} />
      <Route path="/portal" element={<ClientPortal />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
