import logoSena from '../logo/logoSena-removebg-preview.png'

const menuItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Actividades', href: '#actividades' },
  { label: 'Evidencias', href: '#evidencias' },
  { label: 'Soporte', href: '#soporte' },
]

function Navbar({ role, onNavigate, currentView, onLogout }) {
  return (
    <header className="border-b border-green-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img src={logoSena} alt="Logo SENA" className="h-12 w-12 object-contain" />
          <div>
            <p className="text-lg font-semibold text-slate-900">Portal de Seguimiento FPI</p>
            <p className="text-sm text-slate-600">SENA • Formación Profesional Integral</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
            {role === 'aprendiz' ? 'Aprendiz' : 'Instructor'}
          </span>

          <nav className="hidden items-center gap-6 md:flex">
            {menuItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.href.replace('#', ''))}
                className="text-sm font-medium text-slate-700 transition hover:text-green-700"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onLogout}
            className="rounded-full border border-green-200 bg-green-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-800"
          >
            Salir
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
