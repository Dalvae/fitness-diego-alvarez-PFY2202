import { Link } from 'react-router'

function PaginaNoEncontrada() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-2">Página no encontrada</h2>
      <p className="text-slate-600 mb-3">La dirección que buscas no existe.</p>
      <Link to="/" className="text-orange-700 hover:underline">
        Volver al inicio
      </Link>
    </section>
  )
}

export default PaginaNoEncontrada
