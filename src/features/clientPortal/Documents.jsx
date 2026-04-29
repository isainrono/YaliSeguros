import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../../services/fakeApi'

const categoryColors = {
  'Póliza': 'bg-blue-100 text-blue-700',
  'Certificado': 'bg-green-100 text-green-700',
  'Siniestro': 'bg-amber-100 text-amber-700',
  'Factura': 'bg-purple-100 text-purple-700',
  'Condiciones': 'bg-slate-100 text-slate-600',
}

export default function Documents() {
  const { t } = useTranslation()
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fakeApi.getDocuments().then((data) => {
      setDocuments(data)
      setLoading(false)
    })
  }, [])

  const categories = ['all', ...new Set(documents.map((d) => d.category))]

  const filtered = filter === 'all' ? documents : documents.filter((d) => d.category === filter)

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl text-primary font-semibold">{t('portal.documents')}</h2>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === cat
                ? 'bg-primary text-white'
                : 'bg-white text-text-muted border border-slate-200 hover:border-primary/30'
            }`}
          >
            {cat === 'all' ? 'Todos' : cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-5 animate-pulse border border-slate-100">
              <div className="h-4 bg-slate-100 rounded w-1/2 mb-2" />
              <div className="h-3 bg-slate-100 rounded w-1/4" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl p-5 border border-slate-100 hover:border-primary/20 hover:shadow-card transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                {/* PDF icon */}
                <div className="w-10 h-12 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM6 20V4h5v7h7v9H6z" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-primary text-sm truncate">{doc.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[doc.category] || 'bg-slate-100 text-slate-600'}`}>
                      {doc.category}
                    </span>
                    <span className="text-text-light text-xs">{doc.size}</span>
                    <span className="text-text-light text-xs">
                      {new Date(doc.date).toLocaleDateString('es-ES')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Download button (mock) */}
              <button
                className="flex-shrink-0 flex items-center gap-1.5 text-primary hover:text-primary-light text-xs font-semibold transition-colors"
                onClick={() => alert('Descarga simulada — en producción se conectará al backend.')}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                {t('portal.doc_download')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
