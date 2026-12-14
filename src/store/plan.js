import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// plan del usuario: los entrenamientos que agrego y cuales ya hizo, queda guardado en localStorage
export const usePlan = create(
  persist(
    (set) => ({
      plan: [],
      completados: [],

      agregar: (entrenamiento) =>
        set((estado) => {
          if (estado.plan.some((e) => e.id === entrenamiento.id)) return estado
          return { plan: [...estado.plan, entrenamiento] }
        }),

      quitar: (id) =>
        set((estado) => ({
          plan: estado.plan.filter((e) => e.id !== id),
          completados: estado.completados.filter((c) => c !== id),
        })),

      marcar: (id) =>
        set((estado) => {
          if (estado.completados.includes(id)) {
            return { completados: estado.completados.filter((c) => c !== id) }
          }
          return { completados: [...estado.completados, id] }
        }),
    }),
    { name: 'plan-fitness' }
  )
)
