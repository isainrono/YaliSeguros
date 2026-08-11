import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import LoginMock from '../features/clientPortal/LoginMock'
import Dashboard from '../features/clientPortal/Dashboard'
import Policies from '../features/clientPortal/Policies'
import Cases from '../features/clientPortal/Cases'
import Documents from '../features/clientPortal/Documents'
import { fakeApi } from '../services/fakeApi'

const navItems = [
  { key: 'dashboard_title', view: 'dashboard', icon: '🏠' },
  { key: 'policies', view: 'policies', icon: '📋' },
  { key: 'cases', view: 'cases', icon: '⚠️' },
  { key: 'documents', view: 'documents', icon: '📁' },
  { key: 'new_request', view: 'request', icon: '✏️' },
]

function NewRequest({ user }) {
  const { t } = useTranslation()
  const [form, setForm] = useState({ type: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await fakeApi.submitNewRequest({ ...form, userId: user.id })
    setLoading(false)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">✅</div>
        <h3 className="font-serif text-2xl text-primary mb-2">{t('portal.new_request_title')}</h3>
        <p className="text-text-muted">Tu solicitud ha sido enviada. AsesoriaNM se pondrá en contacto contigo en menos de 24h.</p>
        <button onClick={() => setSent(false)} className="btn-ghost mt-6 inline-block">Nueva solicitud</button>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-lg">
      <div>
        <h2 className="font-serif text-2xl text-primary font-semibold">{t('portal.new_request_title')}</h2>
        <p className="text-text-muted text-sm mt-1">{t('portal.new_request_desc')}</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-ambient border border-slate-50 space-y-5">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('portal.request_type')}
          </label>
          <select
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className="input-field"
            required
          >
            <option value="">Selecciona una opción</option>
            <option value="nueva_poliza">Solicitar nueva póliza</option>
            <option value="modificacion">Modificar póliza existente</option>
            <option value="siniestro">Abrir expediente de siniestro</option>
            <option value="cancelacion">Cancelar póliza</option>
            <option value="consulta">Consulta general</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('portal.request_message')}
          </label>
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            className="input-field resize-none"
            placeholder="Describe tu necesidad..."
            required
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 flex items-center justify-center gap-2">
          {loading ? (
            <>
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {t('common.loading')}
            </>
          ) : (
            t('portal.request_send')
          )}
        </button>
      </form>
    </div>
  )
}

function Profile({ user }) {
  return (
    <div className="space-y-6 max-w-lg">
      <h2 className="font-serif text-2xl text-primary font-semibold">Mi Perfil</h2>
      <div className="bg-white rounded-xl p-8 shadow-ambient border border-slate-50">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-serif text-2xl font-bold">
            {user.name[0]}
          </div>
          <div>
            <h3 className="font-serif text-xl text-primary">{user.name}</h3>
            <p className="text-text-muted text-sm">{user.email}</p>
          </div>
        </div>
        {[
          { label: 'Nombre', value: user.name },
          { label: 'Email', value: user.email },
          { label: 'Teléfono', value: user.phone },
          { label: 'DNI/NIE', value: user.dni },
          { label: 'Dirección', value: user.address },
          { label: 'Cliente desde', value: new Date(user.since).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }) },
        ].map((field) => (
          <div key={field.label} className="flex justify-between py-3 border-b border-slate-100 last:border-0">
            <span className="text-xs text-text-light uppercase tracking-wider font-semibold">{field.label}</span>
            <span className="text-sm text-primary font-medium">{field.value}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-text-light text-center">
        Para modificar tus datos, contacta directamente con AsesoriaNM.
      </p>
    </div>
  )
}

export default function ClientPortal() {
  const { t } = useTranslation()
  const [user, setUser] = useState(null)
  const [view, setView] = useState('dashboard')
  const [mobileNav, setMobileNav] = useState(false)

  if (!user) {
    return <LoginMock onLogin={(u) => setUser(u)} />
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard user={user} />
      case 'policies': return <Policies />
      case 'cases': return <Cases />
      case 'documents': return <Documents />
      case 'request': return <NewRequest user={user} />
      case 'profile': return <Profile user={user} />
      default: return <Dashboard user={user} />
    }
  }

  return (
    <div className="min-h-screen bg-surface pt-20 flex">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-100 fixed top-20 bottom-0 left-0 z-30">
        {/* User info */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-serif font-bold">
              {user.name[0]}
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-primary text-sm truncate">{user.name.split(' ')[0]}</p>
              <p className="text-text-light text-xs truncate">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                view === item.view
                  ? 'bg-primary text-white'
                  : 'text-slate-600 hover:bg-surface hover:text-primary'
              }`}
            >
              <span>{item.icon}</span>
              {t(`portal.${item.key}`)}
            </button>
          ))}
          <button
            onClick={() => setView('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              view === 'profile'
                ? 'bg-primary text-white'
                : 'text-slate-600 hover:bg-surface hover:text-primary'
            }`}
          >
            <span>👤</span>
            {t('portal.profile')}
          </button>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => setUser(null)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            {t('portal.logout')}
          </button>
          <Link to="/" className="mt-2 flex items-center gap-2 px-4 py-2 text-xs text-text-light hover:text-primary transition-colors">
            ← Volver al inicio
          </Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-40 flex">
        {navItems.slice(0, 4).map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className={`flex-1 flex flex-col items-center py-3 gap-1 text-xs transition-colors ${
              view === item.view ? 'text-primary' : 'text-slate-400'
            }`}
          >
            <span className="text-base">{item.icon}</span>
            <span className="truncate text-[10px]">{t(`portal.${item.key}`)}</span>
          </button>
        ))}
        <button
          onClick={() => setView(view === 'profile' ? 'dashboard' : 'profile')}
          className={`flex-1 flex flex-col items-center py-3 gap-1 text-xs transition-colors ${
            view === 'profile' ? 'text-primary' : 'text-slate-400'
          }`}
        >
          <span className="text-base">👤</span>
          <span className="text-[10px]">Perfil</span>
        </button>
      </nav>

      {/* Main content */}
      <main className="flex-1 lg:ml-64 pb-24 lg:pb-0">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Demo banner */}
          <div className="bg-gold-pale border border-gold/30 rounded-xl px-5 py-3 mb-6 flex items-center gap-3">
            <span className="text-lg">🔬</span>
            <p className="text-gold-light text-xs">{t('portal.demo_note')}</p>
          </div>

          {renderView()}
        </div>
      </main>
    </div>
  )
}
