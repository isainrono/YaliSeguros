import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import advisorImg from '../assets/asesora.jpeg'

const values = [
  { icon: '🤝', title: 'Orientación personal', desc: 'Escucho tu situación y te ayudo a entender qué opciones encajan mejor contigo.' },
  { icon: '🔍', title: 'Transparencia', desc: 'Te explico con claridad qué cubre tu seguro y qué no, sin tecnicismos.' },
  { icon: '💪', title: 'Defensa activa', desc: 'Cuando tienes un siniestro, soy yo quien pelea tu caso ante la aseguradora.' },
  { icon: '♾️', title: 'Compromiso de por vida', desc: 'No desaparezco tras la venta. Soy tu asesora para siempre.' },
  { icon: '📊', title: 'Análisis riguroso', desc: 'Reviso cada opción disponible para ayudarte a entender si encaja con tus necesidades.' },
  { icon: '❤️', title: 'Cercanía', desc: 'Trato directo, humano y sin intermediarios. Siempre disponible cuando me necesitas.' },
]

const timeline = [
  { year: '2008', event: 'Comienzo de mi carrera en el sector asegurador en una compañía nacional.' },
  { year: '2012', event: 'Especialización en seguros de alto patrimonio y empresas.' },
  { year: '2016', event: 'Responsable de cartera con más de 400 clientes gestionados.' },
  { year: '2019', event: 'Formación avanzada en siniestros complejos y mediación de seguros.' },
  { year: '2024', event: 'Lanzamiento de AsesoriaNM como servicio personal de asesoramiento en seguros.' },
]

export default function About() {
  const { t } = useTranslation()

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-primary py-20 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 opacity-10 pointer-events-none"
          style={{ backgroundImage: `url(${advisorImg})`, backgroundSize: 'cover', backgroundPosition: 'center top' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
        <div className="relative max-w-4xl mx-auto">
          <span className="section-badge bg-gold/20 text-gold-medium border-gold/30">{t('about.badge')}</span>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-semibold mt-3 mb-5">
            {t('about.title')}
          </h1>
          <p className="text-white/70 text-lg max-w-xl">{t('about.subtitle')}</p>
        </div>
      </section>

      {/* Portrait + Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg aspect-[3/4] max-w-sm mx-auto lg:mx-0">
                <img
                  src={advisorImg}
                  alt="AsesoriaNM — asesora de seguros con experiencia"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating stat */}
              <div className="absolute -bottom-4 -right-4 md:right-8 bg-gold text-white p-6 rounded-xl shadow-xl">
                <p className="font-serif text-4xl font-bold">+10</p>
                <p className="text-white/80 text-sm">{t('about.stat_years')}</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="section-title mb-6">Mi historia</h2>
              <div className="prose prose-slate max-w-none space-y-4 text-text-muted text-sm leading-relaxed">
                <p>
                  Empecé mi carrera en el mundo de los seguros hace más de diez años, trabajando en el interior de las propias compañías aseguradoras. Esa experiencia me enseñó algo valioso: muchas veces, el cliente no recibe la defensa que merece porque nadie está de su lado.
                </p>
                <p>
                  Aprendí cómo se aprueban —y cómo se deniegan— las reclamaciones. Vi de cerca la letra pequeña, las cláusulas de exclusión y las estrategias de negociación que las aseguradoras utilizan. Y decidí usar ese conocimiento para proteger a las personas, no a las corporaciones.
                </p>
                <p>
                  Por eso creé AsesoriaNM: un servicio cercano de asesoramiento en seguros. Escucho tus necesidades, traduzco la letra pequeña y te ayudo a comparar las opciones disponibles para que tomes una decisión informada.
                </p>
                <p>
                  Actualmente trabajo con soluciones de Mapfre y estoy ampliando el acceso a otras compañías. Te explicaré siempre con transparencia qué opciones están disponibles en cada momento y cómo encajan con tus necesidades.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/contacto" className="btn-primary inline-block">{t('about.cta')}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">MIS VALORES</span>
            <h2 className="section-title">Por qué trabajar conmigo</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="card-hover">
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-serif text-lg text-primary font-semibold mb-2">{v.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="section-badge">TRAYECTORIA</span>
            <h2 className="section-title">Mi recorrido profesional</h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
            <div className="space-y-10">
              {timeline.map((item) => (
                <div key={item.year} className="relative flex gap-8 pl-20">
                  <div className="absolute left-0 w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center font-serif font-bold text-sm shadow-card">
                    {item.year}
                  </div>
                  <div className="pt-4">
                    <p className="text-text-muted text-sm leading-relaxed">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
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
