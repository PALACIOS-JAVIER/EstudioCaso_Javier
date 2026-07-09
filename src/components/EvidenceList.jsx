function EvidenceList({ activity }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Evidencias</p>
          <h3 className="text-lg font-semibold text-slate-900">{activity?.nombre ?? 'Seleccione una actividad'}</h3>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
          {activity?.evidencias?.length ?? 0} registros
        </span>
      </div>

      {activity ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700">Nombre</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Tipo</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Estado</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {activity.evidencias.map((evidence) => (
                <tr key={evidence.nombre} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-800">{evidence.nombre}</td>
                  <td className="px-4 py-3 text-slate-700">{evidence.tipo}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      {evidence.estadoEntrega}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{evidence.fechaRegistro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-slate-600">
          Elija una actividad para ver sus evidencias asociadas.
        </div>
      )}
    </section>
  )
}

export default EvidenceList
