import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RoleLogin from './components/RoleLogin'
import DashboardView from './components/DashboardView'
import ActivitiesView from './components/ActivitiesView'
import EvidenceView from './components/EvidenceView'
import SupportView from './components/SupportView'
import mockData from './data/mockData.json'

function App() {
  const [selectedActivityId, setSelectedActivityId] = useState(mockData.actividades[0]?.id ?? null)
  const [role, setRole] = useState(null)
  const [view, setView] = useState('inicio')
  const [activityStatus, setActivityStatus] = useState(() =>
    Object.fromEntries(mockData.actividades.map((activity) => [activity.id, activity.estadoEvidencia]))
  )
  const [observations, setObservations] = useState(() =>
    Object.fromEntries(mockData.actividades.map((activity) => [activity.id, activity.observacionesInstructor]))
  )

  const selectedActivity = useMemo(() => {
    return mockData.actividades.find((activity) => activity.id === selectedActivityId) ?? null
  }, [selectedActivityId])

  const stats = {
    total: mockData.actividades.length,
    pendientes: mockData.actividades.filter((activity) => activityStatus[activity.id] === 'Pendiente').length,
    entregadas: mockData.actividades.filter((activity) => activityStatus[activity.id] === 'Entregada').length,
    vencidas: mockData.actividades.filter((activity) => activityStatus[activity.id] === 'Pendiente' && new Date(activity.fechaLimite) < new Date()).length,
  }

  const handleStatusChange = (activityId, newStatus) => {
    setActivityStatus((prev) => ({ ...prev, [activityId]: newStatus }))
  }

  const handleObservationChange = (activityId, value) => {
    setObservations((prev) => ({ ...prev, [activityId]: value }))
  }

  if (!role) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
          <section className="rounded-3xl bg-gradient-to-r from-green-800 to-emerald-700 p-6 text-white shadow-lg sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-100">Portal de seguimiento</p>
            <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Bienvenido al sistema de formación</h1>
            <p className="mt-3 max-w-2xl text-sm text-green-50 sm:text-base">
              Elija el rol con el que desea ingresar para consultar el avance de las actividades asignadas o revisar el proceso del aprendiz.
            </p>
          </section>
          <RoleLogin onLogin={setRole} />
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar
        role={role}
        currentView={view}
        onNavigate={setView}
        onLogout={() => {
          setRole(null)
          setView('inicio')
        }}
      />

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <section id="inicio" className="rounded-3xl bg-gradient-to-r from-green-800 to-emerald-700 p-6 text-white shadow-lg sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-100">Seguimiento de aprendizaje</p>
              <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Ficha {mockData.ficha.numeroFicha} • {mockData.ficha.nombrePrograma}</h1>
            </div>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-green-50 sm:text-base">
            {role === 'aprendiz'
              ? 'Consulte sus actividades, resultados de aprendizaje, fechas de entrega, estados de evidencias y observaciones del instructor.'
              : 'Revise las actividades del aprendiz, observe su avance, registre estados y deje observaciones para orientar el proceso.'}
          </p>
        </section>

        {view === 'inicio' && (
          <DashboardView
            role={role}
            aprendiz={mockData.aprendiz}
            ficha={mockData.ficha}
            activities={mockData.actividades}
            activityStatus={activityStatus}
            observations={observations}
          />
        )}

        {view === 'actividades' && (
          <ActivitiesView
            role={role}
            activities={mockData.actividades}
            selectedActivityId={selectedActivityId}
            onSelectActivity={setSelectedActivityId}
            activityStatus={activityStatus}
            onStatusChange={handleStatusChange}
            onObservationChange={handleObservationChange}
            observations={observations}
          />
        )}

        {view === 'evidencias' && (
          <EvidenceView
            role={role}
            selectedActivity={selectedActivity}
          />
        )}

        {view === 'soporte' && <SupportView role={role} />}
      </main>

      <Footer />
    </div>
  )
}

export default App
