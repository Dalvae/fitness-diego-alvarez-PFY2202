import { Routes, Route } from 'react-router'
import Encabezado from './components/Encabezado'
import Entrenamientos from './pages/Entrenamientos'
import DetalleEntrenamiento from './pages/DetalleEntrenamiento'
import MiPlan from './pages/MiPlan'
import PaginaNoEncontrada from './pages/PaginaNoEncontrada'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Encabezado />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Entrenamientos />} />
          <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
          <Route path="/mi-plan" element={<MiPlan />} />
          <Route path="*" element={<PaginaNoEncontrada />} />
        </Routes>
      </main>

      <footer className="text-center text-xs text-slate-400 py-4">
        Fitness · Desarrollo Frontend II · Diego Alvarez
      </footer>
    </div>
  )
}

export default App
