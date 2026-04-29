import { useTranslation } from 'react-i18next'

const languages = [
  { code: 'es', label: 'ES', flag: '🇪🇸' },
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'ca', label: 'CA', flag: '🏴' },
  { code: 'eu', label: 'EU', flag: '🏴' },
  { code: 'gl', label: 'GL', flag: '🏴' },
]

export default function LanguageSwitcher({ mobile = false }) {
  const { i18n } = useTranslation()
  const current = i18n.language?.slice(0, 2)

  const change = (code) => {
    i18n.changeLanguage(code)
  }

  if (mobile) {
    return (
      <div className="flex items-center gap-2 px-4 py-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => change(lang.code)}
            className={`text-xs font-bold px-2 py-1 rounded transition-all ${
              current === lang.code
                ? 'bg-primary text-white'
                : 'text-slate-500 hover:text-primary'
            }`}
            aria-label={`Switch to ${lang.label}`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1 border-l border-slate-200 pl-4 ml-2">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => change(lang.code)}
          title={lang.flag}
          className={`text-xs font-bold px-2 py-1 rounded transition-all duration-150 ${
            current === lang.code
              ? 'bg-primary text-white'
              : 'text-slate-400 hover:text-primary hover:bg-slate-100'
          }`}
          aria-label={`Switch to ${lang.label}`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
