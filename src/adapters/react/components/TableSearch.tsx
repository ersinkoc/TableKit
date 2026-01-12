import React from 'react'
import { useTable } from '../hooks/useTable'

export function TableSearch({
  placeholder = 'Search...'
}: {
  placeholder?: string
}) {
  const { globalFilter, setGlobalFilter } = useTable()

  return (
    <input
      type="text"
      value={globalFilter}
      onChange={e => setGlobalFilter(e.target.value)}
      placeholder={placeholder}
    />
  )
}
