import { Row, Column } from '../types'

export interface KeyboardHandler {
  (event: KeyboardEvent, table: any): void
}

export const keyboardHandlers: Record<string, KeyboardHandler> = {
  ArrowUp: handleArrowUp,
  ArrowDown: handleArrowDown,
  ArrowLeft: handleArrowLeft,
  ArrowRight: handleArrowRight,
  Home: handleHome,
  End: handleEnd,
  PageUp: handlePageUp,
  PageDown: handlePageDown,
  Enter: handleEnter,
  ' ': handleSpace,
  Space: handleSpace,
  Escape: handleEscape,
  a: handleSelectAll,
  A: handleSelectAll,
  Delete: handleDelete,
  Backspace: handleBackspace
}

function handleArrowUp(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedRow = table.getFocusedRow()
  if (focusedRow) {
    const allRows = table.getRowModel().rows
    const currentIndex = allRows.findIndex(r => r.id === focusedRow.id)
    if (currentIndex > 0) {
      table.focusRow(allRows[currentIndex - 1])
    }
  }
}

function handleArrowDown(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedRow = table.getFocusedRow()
  if (focusedRow) {
    const allRows = table.getRowModel().rows
    const currentIndex = allRows.findIndex(r => r.id === focusedRow.id)
    if (currentIndex < allRows.length - 1) {
      table.focusRow(allRows[currentIndex + 1])
    }
  }
}

function handleArrowLeft(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedCell = table.getFocusedCell()
  if (focusedCell) {
    const visibleColumns = table.getVisibleLeafColumns()
    const currentIndex = visibleColumns.findIndex(c => c.id === focusedCell.column.id)
    if (currentIndex > 0) {
      table.focusCell(focusedCell.row, visibleColumns[currentIndex - 1])
    }
  }
}

function handleArrowRight(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedCell = table.getFocusedCell()
  if (focusedCell) {
    const visibleColumns = table.getVisibleLeafColumns()
    const currentIndex = visibleColumns.findIndex(c => c.id === focusedCell.column.id)
    if (currentIndex < visibleColumns.length - 1) {
      table.focusCell(focusedCell.row, visibleColumns[currentIndex + 1])
    }
  }
}

function handleHome(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedCell = table.getFocusedCell()
  if (focusedCell) {
    const visibleColumns = table.getVisibleLeafColumns()
    if (event.ctrlKey || event.metaKey) {
      table.focusCell(focusedCell.row, visibleColumns[0])
    } else {
      table.focusRow(focusedCell.row)
    }
  }
}

function handleEnd(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedCell = table.getFocusedCell()
  if (focusedCell) {
    const visibleColumns = table.getVisibleLeafColumns()
    if (event.ctrlKey || event.metaKey) {
      table.focusCell(focusedCell.row, visibleColumns[visibleColumns.length - 1])
    } else {
      const allRows = table.getRowModel().rows
      table.focusRow(allRows[allRows.length - 1])
    }
  }
}

function handlePageUp(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const pagination = table.getPagination()
  table.setPageIndex(Math.max(0, pagination.pageIndex - 1))
}

function handlePageDown(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const pagination = table.getPagination()
  const pageCount = table.getPageCount()
  table.setPageIndex(Math.min(pageCount - 1, pagination.pageIndex + 1))
}

function handleEnter(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedHeader = table.getFocusedHeader()
  if (focusedHeader) {
    const column = focusedHeader.column
    if (column.getCanSort()) {
      column.toggleSorting()
    }
  }

  const focusedRow = table.getFocusedRow()
  if (focusedRow && focusedRow.getCanExpand()) {
    focusedRow.toggleExpanded()
  }
}

function handleSpace(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const focusedRow = table.getFocusedRow()
  if (focusedRow && focusedRow.getCanSelect()) {
    focusedRow.toggleSelected()
  }

  const focusedHeader = table.getFocusedHeader()
  if (focusedHeader) {
    const column = focusedHeader.column
    if (column.getCanSort()) {
      column.toggleSorting()
    }
  }
}

function handleEscape(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  table.clearFocus()
  table.setRowSelection({})
}

function handleSelectAll(event: KeyboardEvent, table: any): void {
  if (event.ctrlKey || event.metaKey) {
    event.preventDefault()
    table.toggleAllRowsSelected(true)
  }
}

function handleDelete(event: KeyboardEvent, table: any): void {
  event.preventDefault()
  const selectedRows = table.getSelectedRowModel().rows
  if (selectedRows.length > 0) {
    // Delete selected rows
    // This would need to be implemented based on the use case
    console.log('Delete rows:', selectedRows)
  }
}

function handleBackspace(event: KeyboardEvent, table: any): void {
  // Handle backspace if needed
}

export function handleKeyDown(event: KeyboardEvent, table: any): void {
  const key = event.key
  const handler = keyboardHandlers[key]

  if (handler) {
    handler(event, table)
  }
}
