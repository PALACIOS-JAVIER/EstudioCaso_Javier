function RoleLogin({ onLogin }) {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-700">Acceso al sistema</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">Seleccione su perfil</h2>
        <p className="mt-3 text-sm text-slate-600 sm:text-base">
          Ingrese como aprendiz para consultar sus actividades o como instructor para revisar el avance de la ficha y registrar decisiones.
        </p>
      </div>

      <div className="mt-8 grid w-full gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => onLogin('aprendiz')}
          className="rounded-2xl border border-green-200 bg-green-50 p-6 text-left transition hover:-translate-y-1 hover:shadow-md"
        >
          <p className="text-lg font-semibold text-slate-900">Aprendiz</p>
          <p className="mt-2 text-sm text-slate-600">Consulte las actividades asignadas, resultados de aprendizaje, fechas de entrega, estado de evidencias y observaciones del instructor.</p>
        </button>

        <button
          type="button"
          onClick={() => onLogin('instructor')}
          className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-left text-white transition hover:-translate-y-1 hover:shadow-md"
        >
          <p className="text-lg font-semibold">Instructor</p>
          <p className="mt-2 text-sm text-slate-300">Revise las actividades del aprendiz, valide evidencias y registre aprobaciones, pendientes o rechazos con observaciones.</p>
        </button>
      </div>
    </section>
  )
}

export default RoleLogin
