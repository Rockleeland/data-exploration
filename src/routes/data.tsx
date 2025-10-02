import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/data')({
  component: DataPage,
})

function DataPage() {
  return <div>data</div>
}
