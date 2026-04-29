import { useTranslation } from 'react-i18next'
import ContactForm from '../components/ContactForm'

const contactInfo = [
  { icon: '📞', key: 'info_phone', val: '+34 900 000 000' },
  { icon: '✉️', key: 'info_email', val: 'hola@yaliseguros.com' },
  { icon: '🕐', key: 'info_hours', val_key: 'info_hours_val' },
  { icon: '📍', key: null, label: 'Ubicación', val: 'España (atención nacional)' },
]

export default function Contact() {
  const { t } = useTranslation()

  return (
    <main className="pt-20">
      {/* Header */}
      <div className="bg-primary py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-badge bg-gold/20 text-gold-medium border-gold/30">
            {t('contact.badge')}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mt-3 mb-5">
            {t('contact.title')}
          </h1>
          <p className="text-white/70 text-lg">{t('contact.subtitle')}</p>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Info */}
            <div>
              <h2 className="section-title mb-8">Información de contacto</h2>
              <div className="space-y-5 mb-10">
                {contactInfo.map((item, i) => (
                  <div key={i} className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-text-light uppercase tracking-wider font-semibold mb-0.5">
                        {item.key ? t(`contact.${item.key}`) : item.label}
                      </p>
                      <p className="text-primary font-medium">
                        {item.val_key ? t(`contact.${item.val_key}`) : item.val}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust badges */}
              <div className="bg-white rounded-xl p-6 border border-slate-100 shadow-ambient">
                <p className="text-xs font-bold tracking-widest text-text-light uppercase mb-4">
                  Por qué contactarme
                </p>
                <ul className="space-y-3">
                  {[
                    'Respuesta en menos de 24 horas laborables',
                    'Primera consulta 100% gratuita y sin compromiso',
                    'Atención personalizada, no un call center',
                    'Confidencialidad total de tus datos',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-text-muted">
                      <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
