function ListaEjercicios({ ejercicios }) {
  if (ejercicios.length === 0) {
    return <p className="text-slate-500 text-sm">Este entrenamiento no tiene ejercicios cargados.</p>
  }

  return (
    <table className="w-full text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
      <thead className="bg-slate-100 text-left">
        <tr>
          <th className="px-3 py-2">Ejercicio</th>
          <th className="px-3 py-2">Series</th>
          <th className="px-3 py-2">Repeticiones</th>
        </tr>
      </thead>
      <tbody>
        {ejercicios.map((e) => (
          <tr key={e.nombre} className="border-t border-slate-200">
            <td className="px-3 py-2">{e.nombre}</td>
            <td className="px-3 py-2">{e.series}</td>
            <td className="px-3 py-2">{e.repeticiones}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ListaEjercicios
