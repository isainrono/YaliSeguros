import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../../services/fakeApi'

const statusStyleMap = {
  open: 'status-pending',
  progress: 'status-progress',
  closed: 'status-closed',
}

export default function Cases() {
  const { t } = useTranslation()
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fakeApi.getCases().then((data) => {
      setCases(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
            <div className="h-5 bg-slate-100 rounded w-1/3 mb-3" />
            <div className="h-3 bg-slate-100 rounded w-2/3" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl text-primary font-semibold">{t('portal.cases')}</h2>

      <div className="space-y-4">
        {cases.map((c) => (
          <div key={c.id} className="bg-white rounded-xl p-6 shadow-ambient border border-slate-50">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-mono text-xs text-text-light">{c.id}</p>
                  <span className={statusStyleMap[c.status]}>
                    {t(`portal.status_${c.status}`)}
                  </span>
                </div>
                <h3 className="font-semibold text-primary">{c.description}</h3>
                <p className="text-text-light text-xs mt-1">
                  {c.policyType} · {c.company} · Apertura: {new Date(c.openDate).toLocaleDateString('es-ES')}
                </p>
              </div>
              {c.amount > 0 && (
                <div className="text-right">
                  <p className="font-bold text-primary">{c.amount.toLocaleString('es-ES')}€</p>
                  <p className="text-text-light text-xs">Importe reclamado</p>
                </div>
              )}
            </div>

            {/* Progress bar */}
            {c.status !== 'closed' && (
              <div className="mb-4">
                <div className="flex justify-between text-xs text-text-muted mb-1.5">
                  <span>Progreso de gestión</span>
                  <span className="font-semibold text-primary">{c.progress}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-500"
                    style={{ width: `${c.progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="bg-surface rounded-lg p-3">
              <p className="text-xs text-text-muted">{c.notes}</p>
              <p className="text-xs text-text-light mt-1">
                Última actualización: {new Date(c.lastUpdate).toLocaleDateString('es-ES')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
