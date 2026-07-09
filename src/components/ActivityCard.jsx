const estadoStyles = {
  Entregada: 'bg-emerald-100 text-emerald-700',
  'En proceso': 'bg-amber-100 text-amber-700',
  Pendiente: 'bg-rose-100 text-rose-700',
}

function ActivityCard({ activity, isSelected, onSelect }) {
  return (
    <article className={`rounded-2xl border p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${isSelected ? 'border-green-600 bg-green-50' : 'border-slate-200 bg-white'}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{activity.nombre}</h3>
          <p className="mt-2 text-sm text-slate-600">{activity.resultadoAprendizaje}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${estadoStyles[activity.estadoEvidencia]}`}>
          {activity.estadoEvidencia}
        </span>
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-700">
        <p>
          <span className="font-semibold">Actividad programada:</span> {activity.nombre}
        </p>
        <p>
          <span className="font-semibold">Resultado de aprendizaje:</span> {activity.resultadoAprendizaje}
        </p>
        <p>
          <span className="font-semibold">Fecha de entrega:</span> {activity.fechaLimite}
        </p>
        <p>
          <span className="font-semibold">Estado de evidencia:</span> {activity.estadoEvidencia}
        </p>
        <p>
          <span className="font-semibold">Observación del instructor:</span> {activity.observacionesInstructor}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSelect(activity.id)}
        className="mt-5 inline-flex items-center rounded-full bg-green-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-800"
      >
        Ver Detalles
      </button>
    </article>
  )
}

export default ActivityCard
