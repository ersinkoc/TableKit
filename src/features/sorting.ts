import { SortingStateArray, SortingFn, Row, Column } from '../types'

export function toggleSorting<T>(
  column: Column<T>,
  currentSorting: SortingStateArray,
  isMulti?: boolean
): SortingStateArray {
  const columnId = column.id
  const existingSort = currentSorting.find(s => s.id === columnId)

  let newSorting: SortingStateArray

  if (!existingSort) {
    const nextOrder = column.getNextSortingOrder()
    if (nextOrder) {
      newSorting = isMulti ? [...currentSorting, { id: columnId, desc: nextOrder === 'desc' }] : [{ id: columnId, desc: nextOrder === 'desc' }]
    } else {
      newSorting = currentSorting
    }
  } else {
    const nextOrder = column.getNextSortingOrder()
    if (nextOrder === false) {
      newSorting = currentSorting.filter(s => s.id !== columnId)
    } else {
      newSorting = currentSorting.map(s => s.id === columnId ? { ...s, desc: nextOrder === 'desc' } : s)
    }
  }

  return newSorting
}

export function clearSorting<T>(
  column: Column<T>,
  currentSorting: SortingStateArray
): SortingStateArray {
  return currentSorting.filter(s => s.id !== column.id)
}
