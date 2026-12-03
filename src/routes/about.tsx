import { createFileRoute } from '@tanstack/react-router'
import { loaderRan } from '../timing'

export const Route = createFileRoute('/about')({
  loader: () => loaderRan(),
  component: () => <h3>About</h3>,
})
