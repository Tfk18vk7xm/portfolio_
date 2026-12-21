import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'

export function NotFoundPage() {
  return (
    <Container className="flex min-h-[50vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-sm text-accent-400">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-fog-100">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-fog-400">
        That route does not exist in this portfolio. Return home or browse
        projects.
      </p>
      <div className="mt-6 flex gap-3">
        <Button to="/">Home</Button>
        <Button to="/" variant="secondary">
          Projects
        </Button>
      </div>
    </Container>
  )
}
