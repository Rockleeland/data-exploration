import {
  Bar,
  CartesianGrid,
  Legend,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { flattenObject } from '@/utils/genericUtils'

export const BarChart = ({ data }: { data: any }) => {
  // Info coming from docs: https://recharts.org/en-US/api/BarChart

  const flattenedSample = flattenObject(data[0])
  const allKeys = Object.keys(flattenedSample)

  const numericKeys = allKeys.filter((key) => {
    const value = flattenedSample[key]
    return (
      typeof value === 'number' ||
      (typeof value === 'string' && !isNaN(Number(value)))
    )
  })

  const stringKeys = allKeys.filter((key) => {
    const value = flattenedSample[key]
    return typeof value === 'string' && isNaN(Number(value))
  })

  const xAxisKey = stringKeys.length > 0 ? stringKeys[0] : allKeys[0]
  const barKeys = numericKeys.filter((key) => key !== xAxisKey)

  const colors = [
    '#8884d8',
    '#82ca9d',
    '#ffc658',
    '#ff7300',
    '#00ff00',
    '#ff00ff',
    '#00ffff',
    '#ffff00',
    '#ff0000',
    '#0000ff',
  ]
  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div>No data available</div>
  }

  const flattenedData = data.map((item) => flattenObject(item))

  if (barKeys.length === 0) {
    return <div>No data</div>
  }

  return (
    <div style={{ width: '100%', height: '400px', position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={flattenedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisKey} />
          <YAxis />
          {/* this is needed for zindex because UI looked weird without it */}
          <Tooltip wrapperStyle={{ zIndex: 9999 }} />
          <Legend />
          {barKeys.map((key, index) => (
            <Bar key={key} dataKey={key} fill={colors[index % colors.length]} />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
