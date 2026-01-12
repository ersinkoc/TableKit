import React from 'react'
import { useTable } from '../hooks/useTable'
import { Cell, RowData } from '../../../types'

export function TableCell<T extends RowData>({
  cell
}: {
  cell: Cell<T>
}) {
  const { getCellProps } = useTable()

  return (
    <td {...getCellProps(cell)}>
      {cell.renderCell()}
    </td>
  )
}
