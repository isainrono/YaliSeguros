import { BrowserRouter } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'

function Layout() {
  const location = useLocation()
  const isPortal = location.pathname.startsWith('/portal')

  return (
    <>
      <Navbar />
      <AppRoutes />
      {!isPortal && <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
