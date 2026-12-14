import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useQuery } from '@apollo/client/react'
import { obtenerEntrenamiento } from '../services/entrenamientos'
import { OBTENER_DETALLE_ENTRENAMIENTO } from '../graphql/operaciones'
import { usePlan } from '../store/plan'
import Categoria from '../components/Categoria'
import ListaEjercicios from '../components/ListaEjercicios'
import Boton from '../components/Boton'
import { Cargando, MensajeError } from '../components/Estado'

function DetalleEntrenamiento() {
  const { id } = useParams()

  const [entrenamiento, setEntrenamiento] = useState(null)
  const [error, setError] = useState('')

  const plan = usePlan((estado) => estado.plan)
  const agregar = usePlan((estado) => estado.agregar)
  const quitar = usePlan((estado) => estado.quitar)

  useEffect(() => {
    const controlador = new AbortController()

    obtenerEntrenamiento(id, controlador.signal)
      .then((data) => {
        setError('')
        setEntrenamiento(data)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setEntrenamiento(null)
        setError(err.message)
      })

    return () => controlador.abort()
  }, [id])

  const { data, loading, error: errorGraphql, refetch } = useQuery(OBTENER_DETALLE_ENTRENAMIENTO, {
    variables: { id },
    skip: !entrenamiento,
  })

  if (error) {
    return (
      <section className="flex flex-col gap-4">
        <MensajeError texto={error} />
        <Link to="/" className="text-orange-700 hover:underline">
          Volver a entrenamientos
        </Link>
      </section>
    )
  }

  if (!entrenamiento) return <Cargando texto="Cargando entrenamiento..." />

  const enPlan = plan.some((e) => e.id === entrenamiento.id)
  const detalle = data?.detalleEntrenamiento

  return (
    <section>
      <Link to="/" className="text-sm text-orange-700 hover:underline">
        Volver a entrenamientos
      </Link>

      <div className="bg-white border border-slate-200 rounded-lg p-5 mt-3 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <Categoria nombre={entrenamiento.categoria} />
          <span className="text-sm text-slate-500">{entrenamiento.duracion} min</span>
          <span className="text-sm text-slate-500">Nivel {entrenamiento.nivel}</span>
        </div>
        <h2 className="text-3xl font-bold">{entrenamiento.titulo}</h2>

        <div>
          {enPlan ? (
            <Boton secundario onClick={() => quitar(entrenamiento.id)}>
              Quitar de mi plan
            </Boton>
          ) : (
            <Boton onClick={() => agregar(entrenamiento)}>Agregar a mi plan</Boton>
          )}
        </div>
      </div>

      <h3 className="text-lg font-semibold mt-6 mb-2">Detalle del entrenamiento</h3>

      {loading && <Cargando texto="Cargando ejercicios..." />}

      {errorGraphql && (
        <MensajeError texto={errorGraphql.message}>
          <Boton onClick={() => refetch()}>Reintentar</Boton>
        </MensajeError>
      )}

      {detalle && !errorGraphql && (
        <div className="flex flex-col gap-3">
          <p className="text-slate-600">{detalle.descripcion}</p>
          <p className="font-semibold">Calorías quemadas: {detalle.calorias} kcal</p>
          <ListaEjercicios ejercicios={detalle.ejercicios} />
        </div>
      )}
    </section>
  )
}

export default DetalleEntrenamiento
