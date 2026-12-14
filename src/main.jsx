import { ApolloProvider } from '@apollo/client/react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { apolloClient } from './graphql/client'
import './index.css'

async function iniciarAplicacion() {
  const { worker } = await import('./mocks/browser')
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  })

  createRoot(document.getElementById('root')).render(
    <ApolloProvider client={apolloClient}>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
        <App />
      </BrowserRouter>
    </ApolloProvider>
  )
}

iniciarAplicacion()
