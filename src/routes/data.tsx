import { createFileRoute } from '@tanstack/react-router'
import { useDataStore } from '../stores/dataStore'

export const Route = createFileRoute('/data')({
  component: DataPage,
})

function DataPage() {
  const { dataset } = useDataStore()
  console.log({ dataset })
  return <div>data</div>
}
