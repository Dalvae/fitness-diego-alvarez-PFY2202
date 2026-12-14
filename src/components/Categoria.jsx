const colores = {
  cardio: 'bg-red-100 text-red-700',
  fuerza: 'bg-blue-100 text-blue-700',
  flexibilidad: 'bg-green-100 text-green-700',
}

function Categoria({ nombre }) {
  const color = colores[nombre] ?? 'bg-slate-100 text-slate-700'

  return <span className={`text-xs font-semibold uppercase px-2 py-1 rounded-full ${color}`}>{nombre}</span>
}

export default Categoria
