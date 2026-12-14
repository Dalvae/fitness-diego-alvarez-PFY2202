import { Link } from 'react-router'
import { usePlan } from '../store/plan'
import Categoria from '../components/Categoria'
import Boton from '../components/Boton'

function MiPlan() {
  const plan = usePlan((estado) => estado.plan)
  const completados = usePlan((estado) => estado.completados)
  const marcar = usePlan((estado) => estado.marcar)
  const quitar = usePlan((estado) => estado.quitar)

  if (plan.length === 0) {
    return (
      <section>
        <h2 className="text-2xl font-bold mb-2">Mi plan</h2>
        <p className="text-slate-600 mb-3">Todavía no agregas entrenamientos a tu plan.</p>
        <Link to="/" className="text-orange-700 hover:underline">
          Ver entrenamientos
        </Link>
      </section>
    )
  }

  const minutos = plan.reduce((total, e) => total + e.duracion, 0)

  return (
    <section>
      <h2 className="text-2xl font-bold mb-1">Mi plan</h2>
      <p className="text-slate-600 mb-4">
        {completados.length} de {plan.length} completados · {minutos} min en total
      </p>

      <ul className="flex flex-col gap-3">
        {plan.map((e) => (
          <li
            key={e.id}
            className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <label className="flex items-center gap-3">
              <input type="checkbox" checked={completados.includes(e.id)} onChange={() => marcar(e.id)} />
              <span className={completados.includes(e.id) ? 'line-through text-slate-400' : 'font-semibold'}>
                {e.titulo}
              </span>
              <Categoria nombre={e.categoria} />
            </label>
            <Boton secundario onClick={() => quitar(e.id)}>
              Quitar
            </Boton>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default MiPlan
