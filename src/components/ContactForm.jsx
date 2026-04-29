import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../services/fakeApi'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

export default function ContactForm() {
  const { t } = useTranslation()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = true
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = true
    if (!form.message.trim()) e.message = true
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    await fakeApi.submitContactForm(form)
    setLoading(false)
    setSuccess(true)
    setForm(initialForm)
  }

  if (success) {
    return (
      <div className="bg-white rounded-xl p-10 shadow-ambient border border-slate-50 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-primary mb-2">{t('contact.success_title')}</h3>
        <p className="text-text-muted">{t('contact.success_desc')}</p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-6 btn-ghost"
        >
          {t('common.back')}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-ambient border border-slate-50 space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('contact.name')} *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Nombre completo"
            className={`input-field ${errors.name ? 'border-error ring-2 ring-error/20' : ''}`}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('contact.email')} *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            className={`input-field ${errors.email ? 'border-error ring-2 ring-error/20' : ''}`}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('contact.phone')}
          </label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+34 600 000 000"
            className="input-field"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
            {t('contact.service')}
          </label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">{t('contact.service_placeholder')}</option>
            <option value="health">{t('contact.service_health')}</option>
            <option value="home">{t('contact.service_home')}</option>
            <option value="car">{t('contact.service_car')}</option>
            <option value="business">{t('contact.service_business')}</option>
            <option value="other">{t('contact.service_other')}</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-1.5">
          {t('contact.message')} *
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder="Cuéntame tu situación..."
          className={`input-field resize-none ${errors.message ? 'border-error ring-2 ring-error/20' : ''}`}
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-text-light">{t('contact.privacy')}</p>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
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
            t('contact.cta')
          )}
        </button>
      </div>
    </form>
  )
}
