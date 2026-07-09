function ActivitiesView({ role, activities, selectedActivityId, onSelectActivity, activityStatus, onStatusChange, onObservationChange, observations }) {
  return (
    <section id="actividades" className="space-y-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Actividades</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">Listado completo de actividades</h2>
        <p className="mt-2 text-sm text-slate-600">
          {role === 'aprendiz'
            ? 'Consulta todas las actividades que debes desarrollar, sus fechas, su avance y la guía del instructor.'
            : 'Revisa cada actividad del aprendiz, valida su progreso y deja observaciones claras para el acompañamiento.'}
        </p>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => {
          const visibleStatus = activityStatus[activity.id]
          const visibleObservation = observations[activity.id]
          const progressPercent = activity.id % 2 === 0 ? 70 : 45

          return (
            <article key={activity.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{activity.nombre}</h3>
                  <p className="mt-2 text-sm text-slate-600">{activity.resultadoAprendizaje}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${visibleStatus === 'Entregada' ? 'bg-emerald-100 text-emerald-700' : visibleStatus === 'En proceso' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'}`}>
                  {visibleStatus}
                </span>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Fecha de entrega</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{activity.fechaLimite}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Responsable</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{role === 'aprendiz' ? 'Aprendiz' : 'Instructor'}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Prioridad</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{activity.id % 2 === 0 ? 'Alta' : 'Media'}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Siguiente paso</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">{role === 'aprendiz' ? 'Subir evidencia y esperar revisión' : 'Revisar avance y registrar observación'}</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Progreso de seguimiento</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-green-600" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <p><span className="font-semibold">Observación del instructor:</span> {visibleObservation}</p>
              </div>

              {role === 'instructor' ? (
                <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4">
                  <div className="flex flex-wrap gap-2">
                    {['Aprobado', 'Pendiente', 'Rechazado'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => onStatusChange(activity.id, option)}
                        className={`rounded-full px-3 py-1 text-sm font-medium transition ${visibleStatus === option ? 'bg-green-700 text-white' : 'bg-white text-slate-700 hover:bg-green-50'}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={visibleObservation}
                    onChange={(event) => onObservationChange(activity.id, event.target.value)}
                    rows="2"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-green-500"
                    placeholder="Escriba una observación para el aprendiz"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectActivity(activity.id)}
                  className="mt-4 inline-flex items-center rounded-full bg-green-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-800"
                >
                  Ver Detalles
                </button>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default ActivitiesView
