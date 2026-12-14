import { NavLink } from 'react-router'
import { usePlan } from '../store/plan'

function Encabezado() {
  const cantidad = usePlan((estado) => estado.plan.length)

  function clase({ isActive }) {
    if (isActive) {
      return 'px-4 py-2 rounded-full text-sm font-semibold bg-orange-600 text-white'
    } else {
      return 'px-4 py-2 rounded-full text-sm text-slate-600 hover:bg-slate-100'
    }
  }

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-orange-700">Fitness</h1>
          <p className="text-sm text-slate-500">Seguimiento de entrenamientos</p>
        </div>
        <nav className="flex gap-1">
          <NavLink to="/" end className={clase}>
            Entrenamientos
          </NavLink>
          <NavLink to="/mi-plan" className={clase}>
            Mi plan ({cantidad})
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Encabezado
