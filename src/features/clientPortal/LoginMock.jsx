import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../../services/fakeApi'
import logo from '../../assets/logo.png'

export default function LoginMock({ onLogin }) {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Por favor, completa todos los campos.')
      return
    }
    setLoading(true)
    const result = await fakeApi.login(email, password)
    setLoading(false)
    if (result.success) {
      onLogin(result.user)
    } else {
      setError(result.error)
    }
  }

  /* Acceso de demostración desactivado temporalmente.
  const handleDemo = async () => {
    setLoading(true)
    const result = await fakeApi.login('demo@asesorianm.com', 'demo1234')
    setLoading(false)
    if (result.success) onLogin(result.user)
  }
  */

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-white rounded-2xl p-2.5 flex items-center justify-center mx-auto mb-4 shadow-card border border-slate-100">
            <img src={logo} alt="Logo de AsesoriaNM" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-serif text-2xl text-primary font-semibold">{t('portal.login_title')}</h1>
          <p className="text-text-muted text-sm mt-2">{t('portal.login_subtitle')}</p>
        </div>

        {/* Aviso de demostración desactivado temporalmente.
        <div className="bg-gold-pale border border-gold/30 rounded-xl px-5 py-3 mb-6 flex items-center gap-3">
          <span className="text-xl">🔔</span>
          <p className="text-gold-light text-xs font-medium">{t('portal.demo_note')}</p>
        </div>
        */}

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-card border border-slate-100 p-8 space-y-5">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
              {t('portal.email')}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="input-field"
              autoComplete="email"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-text-muted uppercase tracking-wider">
                {t('portal.password')}
              </label>
              <button type="button" className="text-xs text-gold hover:text-gold-light transition-colors">
                {t('portal.forgot')}
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-center disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {t('common.loading')}
              </>
            ) : (
              t('portal.access')
            )}
          </button>
        </form>

        {/* Acceso con cuenta demo desactivado temporalmente.
        <div className="mt-4">
          <button
            onClick={handleDemo}
            disabled={loading}
            className="w-full border-2 border-primary/20 text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>🚀</span>
            {t('portal.demo_access')}
          </button>
        </div>
        */}
      </div>
    </div>
  )
}
