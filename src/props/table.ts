import { TableProps, Table } from '../types'

export function getTableProps<T extends Record<string, any>>(table: Table<T>): TableProps {
  return {
    ref: (el: HTMLElement | null) => {
      // Handle ref
    },
    role: 'table',
    ...(table as any).options?.ariaLabel && { 'aria-label': (table as any).options.ariaLabel },
    ...(table as any).options?.ariaDescribedBy && { 'aria-describedby': (table as any).options.ariaDescribedBy },
    'aria-rowcount': table.getRowModel().rows.length,
    'aria-colcount': table.getVisibleLeafColumns().length,
    'data-tablekit': ''
  }
}
