import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import advisorImg from '../assets/asesora.jpeg'

const stats = [
  { value: '+10', key: 'years' },
  { value: '+1.000', key: 'families' },
  { value: 'MAPFRE', key: 'companies' },
]

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      {/* Background image — advisor portrait on the right */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute right-0 top-0 h-full w-full md:w-3/5 lg:w-1/2"
          style={{
            backgroundImage: `url(${advisorImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        />
        {/* Gradient overlay: strong on left, fades right */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 md:via-primary/70 to-primary/20 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-44 pb-32 lg:pt-36 lg:pb-20">
        <div className="max-w-2xl">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold/20 text-gold-medium rounded-full text-xs font-bold tracking-widest border border-gold/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-medium animate-pulse" />
            {t('hero.badge')}
          </span>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-semibold leading-tight text-balance mb-6">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            {t('hero.subtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <Link
              to="/contacto"
              className="btn-secondary text-center shadow-lg hover:shadow-xl"
            >
              {t('hero.cta_primary')}
            </Link>
            <Link
              to="/sobre-mi"
              className="btn-outline text-center"
            >
              {t('hero.cta_secondary')}
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8">
            {stats.map((stat) => (
              <div key={stat.key} className="flex flex-col">
                <span className="font-serif text-3xl font-bold text-gold-medium">
                  {stat.value}
                </span>
                <span className="text-white/60 text-sm font-sans">
                  {t(`stats.${stat.key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-white/60 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
