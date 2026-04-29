import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export default function ServiceCard({ icon, badge, title, description, image, to = '/servicios' }) {
  const { t } = useTranslation()

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-ambient border border-slate-50 group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="h-48 relative overflow-hidden bg-primary/5">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center gradient-primary">
            <span className="text-6xl opacity-60">{icon}</span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className="bg-primary/85 backdrop-blur-sm text-white px-3 py-1 rounded text-[10px] font-bold tracking-widest">
            {badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1">
        <div className="text-3xl mb-3">{icon}</div>
        <h3 className="font-serif text-xl text-primary font-semibold mb-3">{title}</h3>
        <p className="text-text-muted text-sm leading-relaxed flex-1">{description}</p>
        <Link
          to={to}
          className="mt-5 inline-flex items-center gap-2 text-gold font-semibold text-sm hover:text-gold-light transition-colors group/link"
        >
          {t('services.details')}
          <svg
            className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </div>
  )
}
