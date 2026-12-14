import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server'
import { renderConTodo } from '../pruebas/render'
import Entrenamientos from '../pages/Entrenamientos'

describe('Entrenamientos', () => {
  it('muestra cargando y despues la lista que entrega la api rest', async () => {
    renderConTodo(<Entrenamientos />)

    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos...')

    expect(await screen.findByRole('heading', { name: 'Rutina de piernas' })).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(8)
    expect(screen.getByText('45 min')).toBeInTheDocument()
  })

  it('filtra por categoria', async () => {
    const usuario = userEvent.setup()
    renderConTodo(<Entrenamientos />)
    await screen.findByRole('heading', { name: 'Rutina de piernas' })

    await usuario.selectOptions(screen.getByLabelText('Categoría'), 'flexibilidad')

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Yoga para la espalda' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Rutina de piernas' })).not.toBeInTheDocument()
  })

  it('busca por nombre y avisa cuando no hay resultados', async () => {
    const usuario = userEvent.setup()
    renderConTodo(<Entrenamientos />)
    await screen.findByRole('heading', { name: 'Rutina de piernas' })

    const buscador = screen.getByLabelText('Buscar')
    await usuario.type(buscador, 'hiit')
    expect(screen.getAllByRole('article')).toHaveLength(1)

    await usuario.clear(buscador)
    await usuario.type(buscador, 'natacion')
    expect(screen.getByText('No hay entrenamientos que coincidan con la búsqueda.')).toBeInTheDocument()
  })

  it('muestra el error del servidor y al reintentar carga la lista', async () => {
    server.use(
      http.get('/api/entrenamientos', () => HttpResponse.json({ mensaje: 'error' }, { status: 500 }), {
        once: true,
      })
    )
    const usuario = userEvent.setup()
    renderConTodo(<Entrenamientos />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Error interno del servidor, intenta de nuevo')

    await usuario.click(screen.getByRole('button', { name: 'Reintentar' }))

    expect(await screen.findByRole('heading', { name: 'Rutina de piernas' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
