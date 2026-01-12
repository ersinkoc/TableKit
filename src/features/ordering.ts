import { ColumnOrderState, Column } from '../types'

export function moveColumn<T>(
  columnId: string,
  toIndex: number,
  currentOrder: ColumnOrderState
): ColumnOrderState {
  const newOrder = [...currentOrder]
  const fromIndex = newOrder.indexOf(columnId)

  if (fromIndex === -1) {
    return newOrder
  }

  newOrder.splice(fromIndex, 1)
  newOrder.splice(toIndex, 0, columnId)

  return newOrder
}

export function resetColumnOrder<T>(
  columns: Column<T>[]
): ColumnOrderState {
  return columns.map(col => col.id)
}
