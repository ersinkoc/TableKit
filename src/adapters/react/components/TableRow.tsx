import React from 'react'
import { useTable } from '../hooks/useTable'
import { Row, RowData } from '../../../types'
import { TableCell } from './TableCell'

export function TableRow<T extends RowData>({
  row
}: {
  row: Row<T>
}) {
  const { getRowProps } = useTable()

  return (
    <tr {...getRowProps(row)}>
      {row.getVisibleCells().map(cell => (
        <TableCell key={cell.id} cell={cell} />
      ))}
    </tr>
  )
}
