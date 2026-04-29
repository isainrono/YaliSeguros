import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { fakeApi } from '../../services/fakeApi'
import { notifications } from './mockData'

export default function Dashboard({ user }) {
  const { t } = useTranslation()
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    fakeApi.getDashboardSummary().then(setSummary)
  }, [])

  const summaryCards = summary
    ? [
        { label: t('portal.active_policies'), value: summary.activePolicies, icon: '📋', color: 'bg-blue-50 text-blue-700' },
        { label: t('portal.open_cases'), value: summary.openCases, icon: '⚠️', color: 'bg-amber-50 text-amber-700' },
        { label: t('portal.upcoming_renewals'), value: summary.upcomingRenewals, icon: '🔔', color: 'bg-purple-50 text-purple-700' },
        {
          label: 'Prima mensual total',
          value: `${summary.totalPremium.toFixed(2)}€`,
          icon: '💶',
          color: 'bg-green-50 text-green-700',
        },
      ]
    : []

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="font-serif text-2xl text-primary font-semibold">
          {t('portal.welcome')}, {user.name.split(' ')[0]} 👋
        </h2>
        <p className="text-text-muted text-sm mt-1">
          Cliente desde {new Date(user.since).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Summary cards */}
      {summary ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {summaryCards.map((card) => (
            <div key={card.label} className="bg-white rounded-xl p-6 shadow-ambient border border-slate-50">
              <div className={`w-11 h-11 ${card.color} rounded-xl flex items-center justify-center text-xl mb-4`}>
                {card.icon}
              </div>
              <p className="font-serif text-2xl font-bold text-primary">{card.value}</p>
              <p className="text-text-muted text-xs mt-1">{card.label}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid sm:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-ambient border border-slate-50 animate-pulse">
              <div className="w-11 h-11 bg-slate-100 rounded-xl mb-4" />
              <div className="h-7 bg-slate-100 rounded w-1/2 mb-2" />
              <div className="h-3 bg-slate-100 rounded w-3/4" />
            </div>
          ))}
        </div>
      )}

      {/* Notifications */}
      <div>
        <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
          Notificaciones recientes
          <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
            {notifications.filter((n) => !n.read).length}
          </span>
        </h3>
        <div className="space-y-3">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`bg-white rounded-xl p-4 border shadow-sm flex items-start gap-4 ${
                !notif.read ? 'border-primary/20' : 'border-slate-100'
              }`}
            >
              <span className="text-2xl flex-shrink-0">{notif.icon}</span>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${!notif.read ? 'font-medium text-primary' : 'text-text-muted'}`}>
                  {notif.message}
                </p>
                <p className="text-xs text-text-light mt-1">
                  {new Date(notif.date).toLocaleDateString('es-ES')}
                </p>
              </div>
              {!notif.read && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0 mt-1" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
