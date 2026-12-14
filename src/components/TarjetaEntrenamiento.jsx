import { Link } from 'react-router'
import Categoria from './Categoria'

function TarjetaEntrenamiento({ entrenamiento }) {
  return (
    <article className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <Categoria nombre={entrenamiento.categoria} />
        <span className="text-sm text-slate-500">{entrenamiento.duracion} min</span>
      </div>
      <h3 className="text-lg font-bold">{entrenamiento.titulo}</h3>
      <p className="text-sm text-slate-500">Nivel {entrenamiento.nivel}</p>
      <Link
        to={`/entrenamientos/${entrenamiento.id}`}
        className="mt-auto text-sm font-semibold text-orange-700 hover:underline"
      >
        Ver detalle
      </Link>
    </article>
  )
}

export default TarjetaEntrenamiento
