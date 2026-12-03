import { createFileRoute } from '@tanstack/react-router'
import { loaderRan } from '../timing'

export const Route = createFileRoute('/')({
  loader: () => loaderRan(),
  component: () => <h3>Home</h3>,
})
