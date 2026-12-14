import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'

// cliente nuevo en cada prueba para que no quede nada en el cache
export function renderConTodo(componente, ruta = '/') {
  const cliente = new ApolloClient({
    link: new HttpLink({ uri: 'http://localhost/graphql' }),
    cache: new InMemoryCache(),
  })

  return render(
    <ApolloProvider client={cliente}>
      <MemoryRouter initialEntries={[ruta]}>{componente}</MemoryRouter>
    </ApolloProvider>
  )
}
