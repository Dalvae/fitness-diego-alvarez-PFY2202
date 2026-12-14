export function Cargando({ texto }) {
  return (
    <div role="status" className="flex items-center gap-3 text-slate-500 py-6">
      <span className="w-5 h-5 border-2 border-orange-600 border-t-transparent rounded-full animate-spin"></span>
      {texto}
    </div>
  )
}

export function MensajeError({ texto, children }) {
  return (
    <div role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <p>{texto}</p>
      {children}
    </div>
  )
}
