import React from 'react'
import { useTable } from '../hooks/useTable'

export function TablePagination() {
  const {
    pagination,
    pageCount,
    canPreviousPage,
    canNextPage,
    previousPage,
    nextPage,
    firstPage,
    lastPage,
    setPageIndex,
    setPageSize
  } = useTable()

  return (
    <div className="table-pagination">
      <button onClick={firstPage} disabled={!canPreviousPage}>
        {'<<'}
      </button>
      <button onClick={previousPage} disabled={!canPreviousPage}>
        {'<'}
      </button>
      <span>
        Page {pagination.pageIndex + 1} of {pageCount}
      </span>
      <button onClick={nextPage} disabled={!canNextPage}>
        {'>'}
      </button>
      <button onClick={lastPage} disabled={!canNextPage}>
        {'>>'}
      </button>
      <select
        value={pagination.pageSize}
        onChange={e => setPageSize(Number(e.target.value))}
      >
        {[10, 25, 50, 100].map(size => (
          <option key={size} value={size}>
            Show {size}
          </option>
        ))}
      </select>
    </div>
  )
}
