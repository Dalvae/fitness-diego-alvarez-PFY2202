import { setupServer } from 'msw/node'
import { handlers } from './handlers'

// lo mismo que browser.js pero para node, lo usan las pruebas
export const server = setupServer(...handlers)
