import { usePlan } from '../store/plan'

const yoga = { id: 5, titulo: 'Yoga para la espalda', duracion: 40, categoria: 'flexibilidad' }

describe('store del plan', () => {
  it('agrega un entrenamiento una sola vez', () => {
    usePlan.getState().agregar(yoga)
    usePlan.getState().agregar(yoga)

    expect(usePlan.getState().plan).toEqual([yoga])
  })

  it('marca y desmarca como completado', () => {
    usePlan.getState().agregar(yoga)

    usePlan.getState().marcar(5)
    expect(usePlan.getState().completados).toEqual([5])

    usePlan.getState().marcar(5)
    expect(usePlan.getState().completados).toEqual([])
  })
})
