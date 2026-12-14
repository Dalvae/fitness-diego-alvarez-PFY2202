import { useEffect, useState } from 'react'
import { obtenerEntrenamientos } from '../services/entrenamientos'
import TarjetaEntrenamiento from '../components/TarjetaEntrenamiento'
import Boton from '../components/Boton'
import { Cargando, MensajeError } from '../components/Estado'

function Entrenamientos() {
  const [entrenamientos, setEntrenamientos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)
  const [busqueda, setBusqueda] = useState('')
  const [categoria, setCategoria] = useState('todas')

  useEffect(() => {
    const controlador = new AbortController()

    obtenerEntrenamientos(controlador.signal)
      .then((data) => {
        setEntrenamientos(data)
        setCargando(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setCargando(false)
      })

    return () => controlador.abort()
  }, [intento])

  function reintentar() {
    setError('')
    setCargando(true)
    setIntento(intento + 1)
  }

  const categorias = [...new Set(entrenamientos.map((e) => e.categoria))]

  const filtrados = entrenamientos.filter((e) => {
    const coincideTexto = e.titulo.toLowerCase().includes(busqueda.toLowerCase())
    const coincideCategoria = categoria === 'todas' || e.categoria === categoria
    return coincideTexto && coincideCategoria
  })

  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
        <div>
          <h2 className="text-2xl font-bold">Entrenamientos disponibles</h2>
          <p className="text-slate-600">Elige un entrenamiento para ver sus ejercicios.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <label className="flex flex-col text-sm text-slate-600">
            Categoría
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 bg-white capitalize"
            >
              <option value="todas">Todas</option>
              {categorias.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col text-sm text-slate-600">
            Buscar
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Nombre del entrenamiento"
              className="border border-slate-300 rounded-lg px-3 py-2 bg-white"
            />
          </label>
        </div>
      </div>

      {cargando && <Cargando texto="Cargando entrenamientos..." />}

      {error && (
        <MensajeError texto={error}>
          <Boton onClick={reintentar}>Reintentar</Boton>
        </MensajeError>
      )}

      {!cargando && !error && filtrados.length === 0 && (
        <p className="text-slate-500">No hay entrenamientos que coincidan con la búsqueda.</p>
      )}

      {!cargando && !error && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((e) => (
            <TarjetaEntrenamiento key={e.id} entrenamiento={e} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Entrenamientos
