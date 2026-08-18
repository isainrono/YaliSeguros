import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ServiceCard from '../components/ServiceCard'
import ContactForm from '../components/ContactForm'
import mapfreLogo from '../assets/mapfre-logo.svg'

const insurers = [{ name: 'Mapfre', logo: mapfreLogo }]

const problemCards = [
  {
    key: 'card1',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    key: 'card2',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
  },
  {
    key: 'card3',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
]

const processSteps = ['step1', 'step2', 'step3', 'step4']

const testimonials = ['t1', 't2', 't3']

const faqKeys = ['q1', 'q2', 'q3', 'q4', 'q5']

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
      >
        <span className="font-semibold text-primary text-sm">{q}</span>
        <svg
          className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`faq-content ${open ? 'open' : ''}`}>
        <div className="px-6 pb-5 text-text-muted text-sm leading-relaxed border-t border-slate-100 pt-4">
          {a}
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const { t } = useTranslation()

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Trust Bar */}
      <section className="bg-white py-10 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-slate-400 text-[10px] font-bold tracking-widest mb-6">
            {t('trust_bar.title')}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
            {insurers.map((insurer) => (
              <img
                key={insurer.name}
                src={insurer.logo}
                alt={`Logo de ${insurer.name}`}
                className="h-8 sm:h-9 w-auto max-w-[180px] object-contain opacity-75 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Problems */}
      <section id="problema" className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">{t('problems.badge')}</span>
            <h2 className="section-title">{t('problems.title')}</h2>
            <p className="section-subtitle mx-auto">{t('problems.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {problemCards.map((card) => (
              <div key={card.key} className="card-hover group">
                <div className="w-14 h-14 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-100 transition-colors">
                  {card.icon}
                </div>
                <h3 className="font-serif text-xl text-primary font-semibold mb-3">
                  {t(`problems.${card.key}_title`)}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {t(`problems.${card.key}_desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="sobre-mi" className="py-24 bg-primary overflow-hidden relative">
        <div className="absolute right-0 top-0 h-full w-64 opacity-5 pointer-events-none flex items-center">
          <svg fill="currentColor" className="text-white w-full" viewBox="0 0 100 100">
            <path d="M50 10a40 40 0 100 80 40 40 0 000-80zm0 8a32 32 0 110 64 32 32 0 010-64zm-4 16v8h-8v8h8v16h8V50h8v-8h-8v-8h-8z" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '+10', key: 'stat_years' },
                { value: '+1.000', key: 'stat_families' },
                { value: 'MAPFRE', key: 'stat_companies' },
              ].map((s) => (
                <div
                  key={s.key}
                  className="bg-white/10 rounded-xl p-6 text-center hover:bg-white/15 transition-colors"
                >
                  <div className="font-serif text-3xl font-bold text-gold-medium mb-2">{s.value}</div>
                  <div className="text-white/60 text-xs leading-snug">{t(`about.${s.key}`)}</div>
                </div>
              ))}
            </div>

            {/* Content */}
            <div>
              <span className="section-badge bg-gold/20 text-gold-medium border-gold/30">
                {t('about.badge')}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mt-2 mb-5">
                {t('about.title')}
              </h2>
              <p className="text-white/75 text-base leading-relaxed mb-8">
                {t('about.subtitle')}
              </p>
              <ul className="space-y-4 mb-10">
                {['check1', 'check2', 'check3', 'check4'].map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-gold-medium" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-white/80 text-sm">{t(`about.${key}`)}</span>
                  </li>
                ))}
              </ul>
              <Link to="/sobre-mi" className="btn-outline inline-block">
                {t('about.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="py-24 bg-surface-alt">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">{t('services.badge')}</span>
            <h2 className="section-title">{t('services.title')}</h2>
            <p className="section-subtitle mx-auto">{t('services.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard
              icon="🏥"
              badge={t('services.health_badge')}
              title={t('services.health_title')}
              description={t('services.health_desc')}
            />
            <ServiceCard
              icon="🏠"
              badge={t('services.home_badge')}
              title={t('services.home_title')}
              description={t('services.home_desc')}
            />
            <ServiceCard
              icon="🏢"
              badge={t('services.business_badge')}
              title={t('services.business_title')}
              description={t('services.business_desc')}
            />
          </div>
        </div>
      </section>

      {/* Insurers */}
      <section id="aseguradoras" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">{t('insurers.badge')}</span>
            <h2 className="section-title">{t('insurers.title')}</h2>
            <p className="section-subtitle mx-auto">{t('insurers.subtitle')}</p>
          </div>
          <div className="flex justify-center">
            {insurers.map((insurer) => (
              <div
                key={insurer.name}
                className="w-full max-w-md min-h-40 bg-surface rounded-xl px-8 py-10 flex items-center justify-center border border-slate-100 hover:border-[#ff002d]/30 hover:shadow-card transition-all group"
              >
                <img
                  src={insurer.logo}
                  alt={`Logo oficial de ${insurer.name}`}
                  className="w-full max-w-[280px] h-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-badge">{t('process.badge')}</span>
            <h2 className="section-title">{t('process.title')}</h2>
            <p className="section-subtitle mx-auto">{t('process.subtitle')}</p>
          </div>
          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent z-0" />
            {processSteps.map((step, i) => (
              <div key={step} className="relative z-10 flex flex-col items-center text-center">
                <div
                  className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg font-serif text-xl font-bold border-4 border-white ${
                    i === 3 ? 'bg-gold text-white' : 'bg-primary text-white'
                  }`}
                >
                  {t(`process.${step}_num`)}
                </div>
                <h4 className="font-semibold text-primary mb-2 uppercase text-xs tracking-widest">
                  {t(`process.${step}_title`)}
                </h4>
                <p className="text-text-muted text-sm leading-relaxed">
                  {t(`process.${step}_desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge bg-gold/20 text-gold-medium border-gold/30">
              {t('testimonials.badge')}
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mt-2">
              {t('testimonials.title')}
            </h2>
            <p className="text-white/60 text-lg mt-3">{t('testimonials.subtitle')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t_key) => (
              <TestimonialCard key={t_key} tKey={t_key} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-surface">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="section-title text-center mb-10">{t('faq.title')}</h2>
          <div className="space-y-3">
            {faqKeys.map((key) => (
              <FAQItem key={key} q={t(`faq.${key}`)} a={t(`faq.a${key.slice(1)}`)} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="section-badge">{t('contact.badge')}</span>
              <h2 className="section-title mt-2 mb-4">{t('contact.title')}</h2>
              <p className="text-text-muted text-lg mb-10">{t('contact.subtitle')}</p>
              <div className="space-y-5">
                {[
                  { icon: '📞', key: 'info_phone', val: '+34665238071' },
                  { icon: '✉️', key: 'info_email', val: 'info@asesorianm.com' },
                  { icon: '🕐', key: 'info_hours', val: t('contact.info_hours_val') },
                ].map((item) => (
                  <div key={item.key} className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-primary/5 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-text-light uppercase tracking-wider font-semibold">
                        {t(`contact.${item.key}`)}
                      </p>
                      <p className="text-primary font-medium text-sm">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gold-pale border-t border-gold/20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary font-semibold mb-5">
            {t('cta.title')}
          </h2>
          <p className="text-text-muted text-lg mb-10 max-w-2xl mx-auto">
            {t('cta.subtitle')}
          </p>
          <Link to="/contacto" className="btn-primary inline-block shadow-lg">
            {t('cta.button')}
          </Link>
        </div>
      </section>
    </main>
  )
}

function TestimonialCard({ tKey }) {
  const { t } = useTranslation()
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:bg-white/15 transition-colors">
      <div className="flex gap-1 mb-5">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-4 h-4 text-gold-medium" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <blockquote className="text-white/85 text-sm leading-relaxed mb-6 italic">
        "{t(`testimonials.${tKey}_text`)}"
      </blockquote>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/30 flex items-center justify-center font-serif font-bold text-white">
          {t(`testimonials.${tKey}_name`)[0]}
        </div>
        <div>
          <p className="font-semibold text-white text-sm">{t(`testimonials.${tKey}_name`)}</p>
          <p className="text-white/50 text-xs">{t(`testimonials.${tKey}_role`)}</p>
        </div>
      </div>
    </div>
  )
}
