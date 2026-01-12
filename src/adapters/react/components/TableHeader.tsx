import React from 'react'
import { useTable } from '../hooks/useTable'
import { HeaderGroup, RowData } from '../../../types'

export function TableHeader<T extends RowData>({
  headerGroup
}: {
  headerGroup: HeaderGroup<T>
}) {
  const { getHeaderGroupProps, getHeaderProps } = useTable<T>()

  return (
    <thead {...getHeaderGroupProps(headerGroup)}>
      {headerGroup.headers.map(header => (
        <th key={header.id} {...getHeaderProps(header)}>
          {header.isPlaceholder ? null : header.renderHeader()}
          {header.column.getIsSorted() === 'asc' && ' 🔼'}
          {header.column.getIsSorted() === 'desc' && ' 🔽'}
        </th>
      ))}
    </thead>
  )
}
