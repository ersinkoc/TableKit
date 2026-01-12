import React from 'react'
import { TableProvider } from '../context'
import { createTable } from '../../../core/table'
import { TableConfig, RowData } from '../../../types'
import { Table } from './Table'

export function DataTable<T extends RowData>({
  data,
  columns,
  ...config
}: TableConfig<T> & {
  data: T[]
  columns: any[]
}) {
  const table = React.useMemo(() => createTable<T>({ data, columns, ...config }), [data, columns])

  return (
    <TableProvider table={table}>
      <Table />
    </TableProvider>
  )
}
