import { createFileRoute } from '@tanstack/react-router'
import { useDataStore } from '../stores/dataStore'
import { BarChart } from '../components/BarChart'

export const Route = createFileRoute('/data')({
  component: DataPage,
})

function DataPage() {
  const { dataset } = useDataStore()
  console.log({ dataset })
  if (!dataset) return null
  return <BarChart data={dataset.data.rows} />
}
