import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConTodo } from '../pruebas/render'
import { usePlan } from '../store/plan'
import MiPlan from '../pages/MiPlan'

const trote = { id: 1, titulo: 'Trote suave en el parque', duracion: 30, categoria: 'cardio' }
const piernas = { id: 2, titulo: 'Rutina de piernas', duracion: 45, categoria: 'fuerza' }

describe('MiPlan', () => {
  it('muestra un mensaje cuando el plan esta vacio', () => {
    renderConTodo(<MiPlan />)

    expect(screen.getByText('Todavía no agregas entrenamientos a tu plan.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver entrenamientos' })).toBeInTheDocument()
  })

  it('lista los entrenamientos del plan con el total de minutos', () => {
    usePlan.setState({ plan: [trote, piernas], completados: [] })
    renderConTodo(<MiPlan />)

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('0 de 2 completados · 75 min en total')).toBeInTheDocument()
  })

  it('marca y desmarca un entrenamiento como completado', async () => {
    usePlan.setState({ plan: [trote, piernas], completados: [] })
    const usuario = userEvent.setup()
    renderConTodo(<MiPlan />)

    const casilla = screen.getByRole('checkbox', { name: /Rutina de piernas/ })
    await usuario.click(casilla)
    expect(casilla).toBeChecked()
    expect(screen.getByText('1 de 2 completados · 75 min en total')).toBeInTheDocument()

    await usuario.click(casilla)
    expect(casilla).not.toBeChecked()
  })

  it('quita un entrenamiento del plan', async () => {
    usePlan.setState({ plan: [trote, piernas], completados: [1] })
    const usuario = userEvent.setup()
    renderConTodo(<MiPlan />)

    await usuario.click(screen.getAllByRole('button', { name: 'Quitar' })[0])

    expect(screen.getAllByRole('listitem')).toHaveLength(1)
    expect(screen.queryByText('Trote suave en el parque')).not.toBeInTheDocument()
    expect(usePlan.getState().completados).toEqual([])
  })
})
