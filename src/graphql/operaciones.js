import { gql } from '@apollo/client'

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(id: $id) {
      id
      descripcion
      calorias
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`
