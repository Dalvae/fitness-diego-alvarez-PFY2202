describe('Fitness', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('lista los entrenamientos con titulo, duracion y categoria', () => {
    cy.get('article').should('have.length', 8)
    cy.contains('article', 'Rutina de piernas').within(() => {
      cy.contains('45 min')
      cy.contains('fuerza')
    })
  })

  it('filtra por categoria y por nombre', () => {
    cy.get('article').should('have.length', 8)

    cy.get('select').select('cardio')
    cy.get('article').should('have.length', 3)

    cy.get('input[type="search"]').type('bicicleta')
    cy.get('article').should('have.length', 1)
    cy.contains('Bicicleta estática')
  })

  it('muestra el detalle de un entrenamiento con sus ejercicios', () => {
    cy.contains('article', 'Pecho y brazos').contains('Ver detalle').click()

    cy.url().should('include', '/entrenamientos/4')
    cy.contains('h2', 'Pecho y brazos')
    cy.contains('Calorías quemadas: 300 kcal')
    cy.get('tbody tr').should('have.length', 4)
    cy.contains('td', 'Press de banca')
  })

  it('agrega un entrenamiento al plan y lo marca como completado', () => {
    cy.contains('article', 'Yoga para la espalda').contains('Ver detalle').click()
    cy.contains('button', 'Agregar a mi plan').click()
    cy.contains('button', 'Quitar de mi plan')

    cy.contains('a', 'Mi plan (1)').click()
    cy.contains('0 de 1 completados')

    cy.get('input[type="checkbox"]').check()
    cy.contains('1 de 1 completados')
  })

  it('quita un entrenamiento del plan', () => {
    cy.contains('article', 'Core y abdominales').contains('Ver detalle').click()
    cy.contains('button', 'Agregar a mi plan').click()
    cy.contains('a', 'Mi plan (1)').click()

    cy.contains('button', 'Quitar').click()
    cy.contains('Todavía no agregas entrenamientos a tu plan.')
  })

  it('avisa cuando el entrenamiento no existe', () => {
    cy.visit('/entrenamientos/99')
    cy.contains('Entrenamiento no encontrado')

    cy.contains('a', 'Volver a entrenamientos').click()
    cy.get('article').should('have.length', 8)
  })
})
