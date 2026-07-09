function ProfileCard({ aprendiz, ficha }) {
  return (
    <section className="rounded-3xl border border-green-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-700">Perfil del aprendiz</p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">{aprendiz.nombreCompleto}</h2>
        </div>
        <div className="rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
          Ficha {aprendiz.ficha}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Programa de formación</p>
          <p className="mt-1 font-semibold text-slate-900">{aprendiz.programa}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm text-slate-600">Correo institucional</p>
          <p className="mt-1 font-semibold text-slate-900">{aprendiz.correo}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-green-50 p-4">
        <p className="text-sm font-semibold text-green-700">Rol activo</p>
        <p className="mt-1 text-sm text-slate-700">Aprendiz en seguimiento de actividades, evidencias y acompañamiento del instructor.</p>
      </div>

      <div className="mt-4 rounded-2xl border border-dashed border-slate-200 p-4">
        <p className="text-sm text-slate-600">Información básica de la ficha de formación</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            {ficha.nombrePrograma}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            Ficha {ficha.numeroFicha}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
            {ficha.cantidadActividades} actividades
          </span>
        </div>
      </div>
    </section>
  )
}

export default ProfileCard
