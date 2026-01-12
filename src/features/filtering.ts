import { ColumnFiltersState, FilterFn, Row } from '../types'

export function setColumnFilter<T>(
  columnId: string,
  value: any,
  currentFilters: ColumnFiltersState
): ColumnFiltersState {
  const existingFilter = currentFilters.find(f => f.id === columnId)

  if (value === undefined || value === null || value === '') {
    return currentFilters.filter(f => f.id !== columnId)
  }

  if (existingFilter) {
    return currentFilters.map(f => f.id === columnId ? { ...f, value } : f)
  }

  return [...currentFilters, { id: columnId, value }]
}

export function applyFilters<T>(
  row: Row<T>,
  filters: ColumnFiltersState,
  getFilterFn: (columnId: string) => FilterFn<T> | undefined
): boolean {
  return filters.every(filter => {
    const filterFn = getFilterFn(filter.id)
    if (!filterFn) return true
    return filterFn(row, filter.id, filter.value)
  })
}

export function applyGlobalFilter<T>(
  row: Row<T>,
  globalFilter: string,
  globalFilterFn: FilterFn<T> | undefined
): boolean {
  if (!globalFilter) return true
  if (!globalFilterFn) return true
  return globalFilterFn(row, '', globalFilter)
}
