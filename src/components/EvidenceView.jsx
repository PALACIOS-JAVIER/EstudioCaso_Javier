function EvidenceView({ role, selectedActivity }) {
  return (
    <section id="evidencias" className="space-y-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Evidencias</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">Seguimiento de evidencias</h2>
        <p className="mt-2 text-sm text-slate-600">
          {role === 'aprendiz'
            ? 'Consulta las evidencias registradas para cada actividad, su estado de entrega y lo que debe mejorar.'
            : 'Revise las evidencias asignadas a la actividad seleccionada y valide su avance con claridad.'}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{selectedActivity?.nombre ?? 'Seleccione una actividad'}</h3>
            <p className="mt-2 text-sm text-slate-600">
              {selectedActivity?.resultadoAprendizaje ?? 'Seleccione una actividad para ver sus evidencias y observaciones del instructor.'}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
            <p><span className="font-semibold">Instructor:</span> {role === 'aprendiz' ? 'Diana Martínez' : 'Seguimiento del aprendiz'}</p>
            <p className="mt-1"><span className="font-semibold">Próxima revisión:</span> {selectedActivity ? 'En la próxima semana' : 'Pendiente'}</p>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700">Nombre</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Tipo</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Estado</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Fecha</th>
                <th className="px-4 py-3 font-semibold text-slate-700">Responsable</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {(selectedActivity?.evidencias ?? []).map((evidence) => (
                <tr key={evidence.nombre} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-slate-800">{evidence.nombre}</td>
                  <td className="px-4 py-3 text-slate-700">{evidence.tipo}</td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      {evidence.estadoEntrega}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{evidence.fechaRegistro}</td>
                  <td className="px-4 py-3 text-slate-700">{role === 'aprendiz' ? 'Aprendiz' : 'Instructor'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default EvidenceView
