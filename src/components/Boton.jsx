function Boton({ children, onClick, secundario }) {
  let clase = 'px-4 py-2 rounded-lg text-sm font-semibold bg-orange-600 text-white hover:bg-orange-700'
  if (secundario) {
    clase = 'px-4 py-2 rounded-lg text-sm font-semibold border border-slate-300 text-slate-700 hover:bg-slate-100'
  }

  return (
    <button type="button" onClick={onClick} className={clase}>
      {children}
    </button>
  )
}

export default Boton
