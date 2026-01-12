import { ColumnSizingState, ColumnSizingInfoState, Column } from '../types'

export function updateColumnSize<T>(
  columnId: string,
  size: number,
  currentSizing: ColumnSizingState,
  column?: Column<T>
): ColumnSizingState {
  const newSize = Math.max(
    column?.columnDef.minSize ?? 0,
    Math.min(
      size,
      column?.columnDef.maxSize ?? Number.MAX_SAFE_INTEGER
    )
  )

  return {
    ...currentSizing,
    [columnId]: newSize
  }
}

export function resetColumnSize<T>(
  columnId: string,
  currentSizing: ColumnSizingState
): ColumnSizingState {
  const newSizing = { ...currentSizing }
  delete newSizing[columnId]
  return newSizing
}

export function resetAllColumnSizes<T>(
  currentSizing: ColumnSizingState
): ColumnSizingState {
  return {}
}

export function getTotalColumnSize(
  columns: Column<any>[],
  sizing: ColumnSizingState
): number {
  return columns.reduce((sum, col) => sum + (sizing[col.id] ?? col.getSize()), 0)
}
