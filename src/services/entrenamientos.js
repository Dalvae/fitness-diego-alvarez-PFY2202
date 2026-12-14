async function pedir(endpoint, signal) {
  try {
    const respuesta = await fetch(endpoint, { signal })

    if (!respuesta.ok) {
      if (respuesta.status === 404) throw new Error('Entrenamiento no encontrado')
      throw new Error('Error interno del servidor, intenta de nuevo')
    }

    return await respuesta.json()
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Ocurrió un error de conexión, por favor intente nuevamente.', { cause: error })
    }
    throw error
  }
}

export function obtenerEntrenamientos(signal) {
  return pedir('/api/entrenamientos', signal)
}

export function obtenerEntrenamiento(id, signal) {
  return pedir(`/api/entrenamientos/${id}`, signal)
}
