function SummaryPanel({ stats }) {
  const cards = [
    { label: 'Total de actividades', value: stats.total, accent: 'bg-green-700 text-white' },
    { label: 'Pendientes', value: stats.pendientes, accent: 'bg-rose-50 text-rose-700' },
    { label: 'Entregadas', value: stats.entregadas, accent: 'bg-emerald-50 text-emerald-700' },
    { label: 'Vencidas', value: stats.vencidas, accent: 'bg-amber-50 text-amber-700' },
  ]

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className={`rounded-2xl border border-slate-200 p-4 shadow-sm ${card.accent}`}>
          <p className="text-sm font-medium opacity-90">{card.label}</p>
          <p className="mt-2 text-3xl font-semibold">{card.value}</p>
        </article>
      ))}
    </section>
  )
}

export default SummaryPanel
