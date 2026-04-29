import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../../services/fakeApi'

const statusMap = {
  active: 'status-active',
  pending: 'status-pending',
  expired: 'status-closed',
}

export default function Policies() {
  const { t } = useTranslation()
  const [policies, setPolicies] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fakeApi.getPolicies().then((data) => {
      setPolicies(data)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-ambient border border-slate-50 animate-pulse">
            <div className="h-5 bg-slate-100 rounded w-1/3 mb-3" />
            <div className="h-3 bg-slate-100 rounded w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl text-primary font-semibold">{t('portal.policies')}</h2>

      <div className="grid gap-4">
        {policies.map((policy) => (
          <div
            key={policy.id}
            className="bg-white rounded-xl p-6 shadow-ambient border border-slate-50 hover:border-primary/20 transition-all cursor-pointer"
            onClick={() => setSelected(selected?.id === policy.id ? null : policy)}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="text-3xl">{policy.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-primary">{policy.type}</h3>
                    <span className={statusMap[policy.status]}>
                      {t(`portal.status_${policy.status}`)}
                    </span>
                  </div>
                  <p className="text-text-light text-xs">{policy.company} · {policy.number}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="font-bold text-primary">{policy.premium.toFixed(2)}€</p>
                <p className="text-text-light text-xs">{t('common.monthly')}</p>
              </div>
            </div>

            {/* Expanded detail */}
            {selected?.id === policy.id && (
              <div className="mt-5 pt-5 border-t border-slate-100 grid sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-xs text-text-light uppercase tracking-wider mb-1">{t('portal.policy_renewal')}</p>
                  <p className="font-medium text-primary">
                    {new Date(policy.renewalDate).toLocaleDateString('es-ES')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-text-light uppercase tracking-wider mb-1">Cobertura</p>
                  <p className="font-medium text-primary">
                    {policy.coverage > 0 ? `${policy.coverage.toLocaleString('es-ES')}€` : 'A todo riesgo'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-text-light uppercase tracking-wider mb-1">Vigencia</p>
                  <p className="font-medium text-primary">
                    {new Date(policy.startDate).toLocaleDateString('es-ES')} →{' '}
                    {new Date(policy.endDate).toLocaleDateString('es-ES')}
                  </p>
                </div>
                <div className="sm:col-span-3">
                  <p className="text-xs text-text-light uppercase tracking-wider mb-1">Detalle</p>
                  <p className="text-text-muted">{policy.details}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
