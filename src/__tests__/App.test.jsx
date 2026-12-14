import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderConTodo } from '../pruebas/render'
import App from '../App'

describe('App', () => {
  it('navega de la lista al detalle y despues al plan', async () => {
    const usuario = userEvent.setup()
    renderConTodo(<App />)

    await screen.findByRole('heading', { name: 'HIIT de cuerpo completo' })
    await usuario.click(screen.getAllByRole('link', { name: 'Ver detalle' })[2])

    expect(await screen.findByText('Burpees')).toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Agregar a mi plan' }))

    await usuario.click(screen.getByRole('link', { name: 'Mi plan (1)' }))
    expect(screen.getByRole('checkbox', { name: /HIIT de cuerpo completo/ })).toBeInTheDocument()
  })

  it('muestra la pagina de error en una ruta que no existe', () => {
    renderConTodo(<App />, '/no-existe')

    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
  })
})
