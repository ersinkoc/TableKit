import React from 'react'
import { useTable } from '../hooks/useTable'

export function TableFooter({
  children
}: {
  children: React.ReactNode
}) {
  const { getTableFootProps } = useTable()

  return (
    <tfoot {...getTableFootProps()}>
      {children}
    </tfoot>
  )
}
