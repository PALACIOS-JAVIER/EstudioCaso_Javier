function SupportView({ role }) {
  return (
    <section id="soporte" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Soporte</p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-900">Canal de acompañamiento</h2>
      <p className="mt-3 text-sm text-slate-600">
        {role === 'aprendiz'
          ? 'Si tienes dudas sobre una actividad o evidencia, puedes contactar a tu instructor para recibir orientación.'
          : 'Use este espacio para dejar acompañamiento, aclaraciones o recomendaciones al aprendiz.'}
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <h3 className="font-semibold text-slate-900">Asistencia institucional</h3>
          <p className="mt-2 text-sm text-slate-600">Centro de Gestión y Desarrollo Sostenible Surcolombiano</p>
        </div>
        <div className="rounded-2xl bg-green-50 p-4">
          <h3 className="font-semibold text-green-800">Observaciones rápidas</h3>
          <p className="mt-2 text-sm text-slate-700">Revisa tus entregas, mantén tus evidencias organizadas y consulta tus fechas límite.</p>
        </div>
      </div>
    </section>
  )
}

export default SupportView
