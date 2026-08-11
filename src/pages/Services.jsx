import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const serviceDetails = [
  {
    key: 'health',
    icon: '🏥',
    coverages: ['Hospitalización y cirugía', 'Médicos especialistas sin lista de espera', 'Urgencias 24h', 'Dental básico', 'Maternidad', 'Salud mental'],
    badge_key: 'health_badge',
    title_key: 'health_title',
    desc_key: 'health_desc',
  },
  {
    key: 'home',
    icon: '🏠',
    coverages: ['Daños por agua e incendio', 'Robo y vandalismo', 'Responsabilidad civil', 'Asistencia en el hogar 24h', 'Vehículos de alta gama', 'Colecciones y objetos de valor'],
    badge_key: 'home_badge',
    title_key: 'home_title',
    desc_key: 'home_desc',
  },
  {
    key: 'business',
    icon: '🏢',
    coverages: ['Responsabilidad civil general', 'Responsabilidad civil profesional', 'Seguro de comercio y multirriesgo', 'Vida y accidentes laborales', 'Flotas de vehículos', 'Ciberriesgos'],
    badge_key: 'business_badge',
    title_key: 'business_title',
    desc_key: 'business_desc',
  },
]

export default function Services() {
  const { t } = useTranslation()

  return (
    <main className="pt-20">
      {/* Page Header */}
      <div className="bg-primary py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="section-badge bg-gold/20 text-gold-medium border-gold/30">
            {t('services.badge')}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mt-3 mb-5">
            {t('services.title')}
          </h1>
          <p className="text-white/70 text-lg">{t('services.subtitle')}</p>
        </div>
      </div>

      {/* Services detail */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-16">
            {serviceDetails.map((service, i) => (
              <div
                key={service.key}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
              >
                {/* Text */}
                <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <span className="section-badge">{t(`services.${service.badge_key}`)}</span>
                  <h2 className="section-title mt-2 mb-4">{t(`services.${service.title_key}`)}</h2>
                  <p className="text-text-muted leading-relaxed mb-8">{t(`services.${service.desc_key}`)}</p>
                  <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                    {service.coverages.map((cov) => (
                      <li key={cov} className="flex items-center gap-2 text-sm text-text-muted">
                        <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {cov}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contacto" className="btn-primary inline-block">
                    Solicitar información gratuita
                  </Link>
                </div>

                {/* Visual card */}
                <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-100 text-center">
                    <div className="text-8xl mb-6">{service.icon}</div>
                    <div className="w-16 h-1 bg-gold rounded-full mx-auto mb-6" />
                    <p className="text-text-muted text-sm italic">
                      "Cada cliente necesita una solución única. Por eso analizo cada caso de forma personalizada antes de recomendar ninguna póliza."
                    </p>
                    <p className="mt-4 font-semibold text-primary text-sm">— AsesoriaNM, Asesora de Seguros</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gold-pale border-t border-gold/20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="section-title mb-5">{t('cta.title')}</h2>
          <p className="text-text-muted text-lg mb-8">{t('cta.subtitle')}</p>
          <Link to="/contacto" className="btn-primary inline-block shadow-lg">{t('cta.button')}</Link>
        </div>
      </section>
    </main>
  )
}
