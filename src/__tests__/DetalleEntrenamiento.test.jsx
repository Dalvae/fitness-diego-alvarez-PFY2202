import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router'
import { renderConTodo } from '../pruebas/render'
import { usePlan } from '../store/plan'
import DetalleEntrenamiento from '../pages/DetalleEntrenamiento'

function renderDetalle(id) {
  return renderConTodo(
    <Routes>
      <Route path="/entrenamientos/:id" element={<DetalleEntrenamiento />} />
    </Routes>,
    `/entrenamientos/${id}`
  )
}

describe('DetalleEntrenamiento', () => {
  it('muestra los datos de la api rest y el detalle de graphql', async () => {
    renderDetalle(2)

    expect(await screen.findByRole('heading', { name: 'Rutina de piernas' })).toBeInTheDocument()
    expect(await screen.findByText('Calorías quemadas: 350 kcal')).toBeInTheDocument()

    const filas = within(screen.getByRole('table')).getAllByRole('row')
    expect(filas).toHaveLength(5)
    expect(within(filas[1]).getByText('Sentadillas')).toBeInTheDocument()
    expect(within(filas[1]).getByText('12')).toBeInTheDocument()
  })

  it('avisa cuando el entrenamiento no existe', async () => {
    renderDetalle(99)

    expect(await screen.findByRole('alert')).toHaveTextContent('Entrenamiento no encontrado')
    expect(screen.getByRole('link', { name: 'Volver a entrenamientos' })).toBeInTheDocument()
  })

  it('agrega y quita el entrenamiento del plan', async () => {
    const usuario = userEvent.setup()
    renderDetalle(5)

    await usuario.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }))
    expect(usePlan.getState().plan).toHaveLength(1)
    expect(usePlan.getState().plan[0].titulo).toBe('Yoga para la espalda')

    await usuario.click(screen.getByRole('button', { name: 'Quitar de mi plan' }))
    expect(usePlan.getState().plan).toHaveLength(0)
    expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeInTheDocument()
  })

})
