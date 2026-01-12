import React from 'react'
import { useTable } from '../hooks/useTable'
import { TableRow } from './TableRow'
import { Row, RowData } from '../../../types'

export function TableBody<T extends RowData>() {
  const { rows, getTableBodyProps } = useTable<T>()

  return (
    <tbody {...getTableBodyProps()}>
      {rows.map((row: Row<T>) => (
        <TableRow key={row.id} row={row} />
      ))}
    </tbody>
  )
}
