import { HeaderProps, Header, Column } from '../types'

export function getHeaderProps<T>(header: Header<T>): HeaderProps {
  const column = header.column
  const isSorted = column.getIsSorted()

  const style: HeaderProps['style'] = {
    width: `${header.getSize()}px`
  }

  if (column.columnDef.minSize !== undefined) {
    style.minWidth = `${column.columnDef.minSize}px`
  }

  if (column.columnDef.maxSize !== undefined) {
    style.maxWidth = `${column.columnDef.maxSize}px`
  }

  return {
    ref: (el: HTMLElement | null) => {
      // header.ref is not in the interface, handle differently
    },
    role: 'columnheader',
    scope: 'col',
    'aria-colindex': header.index + 1,
    colSpan: header.colSpan,
    rowSpan: header.rowSpan,
    'aria-sort': isSorted === 'asc' ? 'ascending' : isSorted === 'desc' ? 'descending' : 'none',
    style,
    onClick: (e: MouseEvent) => {
      if (column.getCanSort()) {
        column.getToggleSortingHandler()(e)
      }
    },
    onMouseDown: (e: MouseEvent) => {
      if (column.getCanResize()) {
        header.getResizeHandler()(e)
      }
    },
    onTouchStart: (e: TouchEvent) => {
      if (column.getCanResize()) {
        header.getResizeHandler()(e)
      }
    }
  }
}
