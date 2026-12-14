export const entrenamientos = [
  { id: 1, titulo: 'Trote suave en el parque', duracion: 30, categoria: 'cardio', nivel: 'principiante' },
  { id: 2, titulo: 'Rutina de piernas', duracion: 45, categoria: 'fuerza', nivel: 'intermedio' },
  { id: 3, titulo: 'HIIT de cuerpo completo', duracion: 20, categoria: 'cardio', nivel: 'avanzado' },
  { id: 4, titulo: 'Pecho y brazos', duracion: 50, categoria: 'fuerza', nivel: 'intermedio' },
  { id: 5, titulo: 'Yoga para la espalda', duracion: 40, categoria: 'flexibilidad', nivel: 'principiante' },
  { id: 6, titulo: 'Bicicleta estática', duracion: 35, categoria: 'cardio', nivel: 'intermedio' },
  { id: 7, titulo: 'Core y abdominales', duracion: 15, categoria: 'fuerza', nivel: 'principiante' },
  { id: 8, titulo: 'Estiramiento completo', duracion: 25, categoria: 'flexibilidad', nivel: 'principiante' },
]

export const detalles = {
  1: {
    descripcion: 'Trote a ritmo cómodo para partir la semana, sirve para ganar resistencia de a poco.',
    calorias: 280,
    ejercicios: [
      { nombre: 'Caminata de calentamiento', series: 1, repeticiones: '5 min' },
      { nombre: 'Trote continuo', series: 1, repeticiones: '20 min' },
      { nombre: 'Caminata para bajar pulsaciones', series: 1, repeticiones: '5 min' },
    ],
  },
  2: {
    descripcion: 'Trabajo de piernas con peso, enfocado en cuádriceps y glúteos.',
    calorias: 350,
    ejercicios: [
      { nombre: 'Sentadillas', series: 4, repeticiones: '12' },
      { nombre: 'Estocadas', series: 3, repeticiones: '10 por pierna' },
      { nombre: 'Peso muerto', series: 4, repeticiones: '8' },
      { nombre: 'Elevación de talones', series: 3, repeticiones: '15' },
    ],
  },
  3: {
    descripcion: 'Intervalos de alta intensidad, 40 segundos de trabajo por 20 de descanso.',
    calorias: 320,
    ejercicios: [
      { nombre: 'Burpees', series: 4, repeticiones: '40 seg' },
      { nombre: 'Saltos de tijera', series: 4, repeticiones: '40 seg' },
      { nombre: 'Escaladores', series: 4, repeticiones: '40 seg' },
      { nombre: 'Sentadillas con salto', series: 4, repeticiones: '40 seg' },
    ],
  },
  4: {
    descripcion: 'Rutina de tren superior con mancuernas y banco.',
    calorias: 300,
    ejercicios: [
      { nombre: 'Press de banca', series: 4, repeticiones: '10' },
      { nombre: 'Flexiones', series: 3, repeticiones: '15' },
      { nombre: 'Curl de bíceps', series: 3, repeticiones: '12' },
      { nombre: 'Fondos de tríceps', series: 3, repeticiones: '10' },
    ],
  },
  5: {
    descripcion: 'Posturas suaves para soltar la espalda después de estar todo el día sentado.',
    calorias: 150,
    ejercicios: [
      { nombre: 'Gato y vaca', series: 2, repeticiones: '10' },
      { nombre: 'Postura del niño', series: 2, repeticiones: '1 min' },
      { nombre: 'Perro boca abajo', series: 3, repeticiones: '45 seg' },
      { nombre: 'Torsión acostado', series: 2, repeticiones: '1 min por lado' },
    ],
  },
  6: {
    descripcion: 'Pedaleo con cambios de resistencia cada cinco minutos.',
    calorias: 400,
    ejercicios: [
      { nombre: 'Pedaleo suave', series: 1, repeticiones: '5 min' },
      { nombre: 'Subida con resistencia alta', series: 5, repeticiones: '3 min' },
      { nombre: 'Sprint', series: 5, repeticiones: '1 min' },
      { nombre: 'Pedaleo de vuelta a la calma', series: 1, repeticiones: '5 min' },
    ],
  },
  7: {
    descripcion: 'Rutina corta para la zona media, se puede hacer en la casa sin equipo.',
    calorias: 120,
    ejercicios: [
      { nombre: 'Plancha', series: 3, repeticiones: '45 seg' },
      { nombre: 'Abdominales cortos', series: 3, repeticiones: '20' },
      { nombre: 'Elevación de piernas', series: 3, repeticiones: '12' },
    ],
  },
  8: {
    descripcion: 'Estiramiento de todo el cuerpo para después de entrenar.',
    calorias: 90,
    ejercicios: [
      { nombre: 'Estiramiento de cuello', series: 2, repeticiones: '30 seg' },
      { nombre: 'Estiramiento de isquiotibiales', series: 2, repeticiones: '45 seg por pierna' },
      { nombre: 'Estiramiento de hombros', series: 2, repeticiones: '30 seg por brazo' },
      { nombre: 'Mariposa', series: 2, repeticiones: '1 min' },
    ],
  },
}
