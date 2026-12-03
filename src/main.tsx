import ReactDOM from 'react-dom/client'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { report } from './timing'

// gcTime 0: every visit creates a new match, whose loader the navigation waits for.
const router = createRouter({ routeTree, defaultGcTime: 0 })

router.subscribe('onResolved', ({ toLocation }) => report(toLocation.pathname))

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

ReactDOM.createRoot(document.getElementById('app')!).render(<RouterProvider router={router} />)
