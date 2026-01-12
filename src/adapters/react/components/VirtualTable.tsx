import React, { useRef, useEffect } from 'react'
import { TableProvider } from '../context'
import { createTable } from '../../../core/table'
import { TableConfig, RowData } from '../../../types'
import { Table } from './Table'

export function VirtualTable<T extends RowData>({
  data,
  columns,
  height = 400,
  estimatedRowHeight = 40,
  ...config
}: TableConfig<T> & {
  data: T[]
  columns: any[]
  height?: number
  estimatedRowHeight?: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  const table = React.useMemo(
    () =>
      createTable<T>({
        data,
        columns,
        enableVirtualization: true,
        estimatedRowHeight,
        overscan: 5,
        ...config
      }),
    [data, columns, estimatedRowHeight, config]
  )

  return (
    <TableProvider table={table}>
      <div
        ref={containerRef}
        style={{
          height: `${height}px`,
          overflow: 'auto'
        }}
      >
        <Table />
      </div>
    </TableProvider>
  )
}
