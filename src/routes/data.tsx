import { createFileRoute } from '@tanstack/react-router'
import { useDataStore } from '../stores/dataStore'
import { BarChart } from '../components/BarChart'
import { Table } from '@/components/Table'

export const Route = createFileRoute('/data')({
  component: DataPage,
})

function DataPage() {
  const { dataset } = useDataStore()
  console.log({ dataset })
  if (!dataset) return null
  return (
    <div>
      <BarChart data={dataset.data.rows} />
      <Table data={dataset.data.rows} />
    </div>
  )
}
