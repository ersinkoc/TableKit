import { RowSelectionState, Row } from '../types'

export function toggleRowSelection<T>(
  rowId: string,
  value: boolean | undefined,
  currentSelection: RowSelectionState
): RowSelectionState {
  const newValue = value ?? !currentSelection[rowId]

  if (newValue) {
    return {
      ...currentSelection,
      [rowId]: true
    }
  } else {
    const newSelection = { ...currentSelection }
    delete newSelection[rowId]
    return newSelection
  }
}

export function toggleAllRows<T>(
  rows: Row<T>[],
  value: boolean | undefined,
  currentSelection: RowSelectionState,
  canSelect: (row: Row<T>) => boolean
): RowSelectionState {
  const newValue = value ?? !areAllRowsSelected(rows, currentSelection, canSelect)
  const newSelection: RowSelectionState = {}

  if (newValue) {
    for (const row of rows) {
      if (canSelect(row)) {
        newSelection[row.id] = true
      }
    }
  }

  return newSelection
}

export function areAllRowsSelected<T>(
  rows: Row<T>[],
  selection: RowSelectionState,
  canSelect: (row: Row<T>) => boolean
): boolean {
  const selectableRows = rows.filter(row => canSelect(row))
  if (selectableRows.length === 0) return false

  return selectableRows.every(row => selection[row.id])
}

export function areSomeRowsSelected<T>(
  rows: Row<T>[],
  selection: RowSelectionState,
  canSelect: (row: Row<T>) => boolean
): boolean {
  const selectableRows = rows.filter(row => canSelect(row))
  return selectableRows.some(row => selection[row.id])
}
