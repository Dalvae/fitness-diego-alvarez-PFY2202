import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Boton from '../components/Boton'
import Categoria from '../components/Categoria'

describe('componentes chicos', () => {
  it('el boton ejecuta la funcion al hacer click', async () => {
    const alHacerClick = jest.fn()
    render(<Boton onClick={alHacerClick}>Guardar</Boton>)

    await userEvent.click(screen.getByRole('button', { name: 'Guardar' }))

    expect(alHacerClick).toHaveBeenCalledTimes(1)
  })

  it('la categoria usa un color gris si no la conoce', () => {
    render(<Categoria nombre="pilates" />)

    expect(screen.getByText('pilates')).toHaveClass('bg-slate-100')
  })
})
