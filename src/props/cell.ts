import { CellProps, Cell } from '../types'

export function getCellProps<T>(cell: Cell<T>): CellProps {
  return {
    ref: (el: HTMLElement | null) => {
      // Handle ref
    },
    role: 'cell',
    'aria-colindex': cell.column.getLeafColumns().findIndex(c => c.id === cell.column.id) + 1,
    'data-column-id': cell.column.id,
    tabIndex: 0,
    onClick: (e: MouseEvent) => {
      // Handle cell click
    }
  }
}
