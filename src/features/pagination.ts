import { PaginationState } from '../types'

export function getPageCount(totalRows: number, pageSize: number): number {
  return Math.ceil(totalRows / pageSize)
}

export function getPaginatedRows<T>(
  rows: T[],
  pagination: PaginationState
): T[] {
  const start = pagination.pageIndex * pagination.pageSize
  const end = start + pagination.pageSize
  return rows.slice(start, end)
}

export function canGoToPreviousPage(pagination: PaginationState): boolean {
  return pagination.pageIndex > 0
}

export function canGoToNextPage(
  pagination: PaginationState,
  totalRows: number
): boolean {
  const pageCount = getPageCount(totalRows, pagination.pageSize)
  return pagination.pageIndex < pageCount - 1
}
