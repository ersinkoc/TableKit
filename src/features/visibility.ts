import { ColumnVisibilityState, Column } from '../types'

export function toggleColumnVisibility<T>(
  columnId: string,
  value: boolean | undefined,
  currentVisibility: ColumnVisibilityState
): ColumnVisibilityState {
  const newValue = value ?? !currentVisibility[columnId]

  if (newValue) {
    return {
      ...currentVisibility,
      [columnId]: true
    }
  } else {
    return {
      ...currentVisibility,
      [columnId]: false
    }
  }
}

export function toggleAllColumns<T>(
  columns: Column<T>[],
  value: boolean | undefined,
  currentVisibility: ColumnVisibilityState
): ColumnVisibilityState {
  const newValue = value ?? !areAllColumnsVisible(columns, currentVisibility)
  const newVisibility: ColumnVisibilityState = {}

  for (const column of columns) {
    if (column.getCanHide()) {
      newVisibility[column.id] = newValue
    }
  }

  return newVisibility
}

export function areAllColumnsVisible<T>(
  columns: Column<T>[],
  visibility: ColumnVisibilityState
): boolean {
  const hideableColumns = columns.filter(col => col.getCanHide())
  if (hideableColumns.length === 0) return true

  return hideableColumns.every(col => visibility[col.id] !== false)
}

export function areSomeColumnsVisible<T>(
  columns: Column<T>[],
  visibility: ColumnVisibilityState
): boolean {
  const hideableColumns = columns.filter(col => col.getCanHide())
  const visibleCount = hideableColumns.filter(col => visibility[col.id] !== false).length

  return visibleCount > 0 && visibleCount < hideableColumns.length
}
