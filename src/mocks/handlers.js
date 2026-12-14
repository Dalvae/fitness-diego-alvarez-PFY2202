import { delay, graphql, http, HttpResponse } from 'msw'
import { entrenamientos, detalles } from './datos'

export const handlers = [
  http.get('/api/entrenamientos', async () => {
    await delay()
    return HttpResponse.json(entrenamientos)
  }),

  http.get('/api/entrenamientos/:id', async ({ params }) => {
    await delay()

    const entrenamiento = entrenamientos.find((e) => String(e.id) === params.id)
    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: 'Entrenamiento no encontrado' }, { status: 404 })
    }

    return HttpResponse.json(entrenamiento)
  }),

  graphql.query('ObtenerDetalleEntrenamiento', async ({ variables }) => {
    await delay()

    const detalle = detalles[variables.id]
    if (!detalle) {
      return HttpResponse.json({ errors: [{ message: 'No hay detalle para este entrenamiento' }] })
    }

    // apollo pide __typename, un servidor real lo manda solo
    return HttpResponse.json({
      data: {
        detalleEntrenamiento: {
          __typename: 'DetalleEntrenamiento',
          id: variables.id,
          descripcion: detalle.descripcion,
          calorias: detalle.calorias,
          ejercicios: detalle.ejercicios.map((e) => ({ __typename: 'Ejercicio', ...e })),
        },
      },
    })
  }),
]
