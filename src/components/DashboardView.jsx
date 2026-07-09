function DashboardView({ role, aprendiz, ficha, activities, selectedActivityId, onSelectActivity, onStatusChange, onObservationChange, activityStatus, observations }) {
  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Inicio</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">Bienvenido, {aprendiz.nombreCompleto}</h2>
        <p className="mt-3 text-sm text-slate-600">
          {role === 'aprendiz'
            ? 'Aquí puedes ver un resumen general de tus actividades, evidencias y el estado del proceso formativo.'
            : 'Aquí puedes revisar el avance del aprendiz, supervisar evidencias y dejar observaciones orientadas.'}
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">Resumen de la ficha</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Programa</p>
              <p className="mt-1 font-semibold text-slate-900">{ficha.nombrePrograma}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Ficha</p>
              <p className="mt-1 font-semibold text-slate-900">{ficha.numeroFicha}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Actividades</p>
              <p className="mt-1 font-semibold text-slate-900">{ficha.cantidadActividades}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-600">Correo</p>
              <p className="mt-1 font-semibold text-slate-900">{aprendiz.correo}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-900 p-5 text-white shadow-sm">
          <h3 className="text-lg font-semibold">Seguimiento del proceso</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>• {activities.filter((item) => activityStatus[item.id] === 'Entregada').length} actividades entregadas.</li>
            <li>• {activities.filter((item) => activityStatus[item.id] === 'En proceso').length} actividades en proceso.</li>
            <li>• {activities.filter((item) => activityStatus[item.id] === 'Pendiente').length} actividades pendientes.</li>
            <li>• {role === 'aprendiz' ? 'Puede revisar sus evidencias y observaciones.' : 'Puede aprobar, rechazar o dejar pendiente.'}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default DashboardView
