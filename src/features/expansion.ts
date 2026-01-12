import { ExpandedState, Row } from '../types'

export function toggleRowExpansion<T>(
  rowId: string,
  value: boolean | undefined,
  currentExpanded: ExpandedState
): ExpandedState {
  if (currentExpanded === true) {
    return currentExpanded
  }

  const newValue = value ?? !currentExpanded[rowId]

  if (newValue) {
    return {
      ...currentExpanded,
      [rowId]: true
    }
  } else {
    const newExpanded = { ...currentExpanded }
    delete newExpanded[rowId]
    return newExpanded
  }
}

export function toggleAllExpansion<T>(
  rows: Row<T>[],
  value: boolean | undefined,
  currentExpanded: ExpandedState,
  canExpand: (row: Row<T>) => boolean
): ExpandedState {
  const newValue = value ?? !areAllRowsExpanded(rows, currentExpanded, canExpand)
  const newExpanded: Record<string, boolean> = {}

  if (newValue) {
    for (const row of rows) {
      if (canExpand(row)) {
        newExpanded[row.id] = true
      }
    }
  }

  return newExpanded
}

export function areAllRowsExpanded<T>(
  rows: Row<T>[],
  expanded: ExpandedState,
  canExpand: (row: Row<T>) => boolean
): boolean {
  const expandableRows = rows.filter(row => canExpand(row))
  if (expandableRows.length === 0) return false

  if (expanded === true) return true

  return expandableRows.every(row => expanded[row.id])
}

export function areSomeRowsExpanded<T>(
  rows: Row<T>[],
  expanded: ExpandedState,
  canExpand: (row: Row<T>) => boolean
): boolean {
  const expandableRows = rows.filter(row => canExpand(row))

  if (expanded === true) return true

  return expandableRows.some(row => expanded[row.id])
}
