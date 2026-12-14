import '@testing-library/jest-dom'
import { server } from '../mocks/server'
import { usePlan } from '../store/plan'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

afterEach(() => {
  server.resetHandlers()
  usePlan.setState({ plan: [], completados: [] })
})

afterAll(() => server.close())
