import * as React from 'react'

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'

export const Table = ({ data }: { data: any }) => {
  if (!data || data.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">No data available</div>
    )
  }
  // Info coming from: https://tanstack.com/table/latest/docs/framework/react/examples/basic
  const columnHelper = createColumnHelper<any>()

  const columns = React.useMemo(() => {
    const firstRow = data[0]
    const keys = Object.keys(firstRow)

    return keys.map((key) =>
      columnHelper.accessor(key, {
        header: () => (
          <span className="capitalize">
            {key.replace(/([A-Z])/g, ' $1').trim()}
          </span>
        ),
        cell: (info) => {
          const value = info.getValue()
          // Handle different data types
          if (typeof value === 'object' && value !== null) {
            return <span className="text-gray-500 italic">Object</span>
          }
          if (Array.isArray(value)) {
            return (
              <span className="text-gray-500 italic">
                Array ({value.length})
              </span>
            )
          }
          return String(value)
        },
      }),
    )
  }, [data, columnHelper])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="p-2">
      <table className="border border-gray-300">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="border-b border-r border-gray-300 px-1 py-0.5"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="border-b border-gray-300">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="border-b border-r border-gray-300 px-1 py-0.5"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="h-4" />
    </div>
  )
}
