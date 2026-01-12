import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react'
import { Table, TableConfig, RowData } from '../../../types'

interface TableContextValue<T extends RowData> {
  table: Table<T>
}

const TableContext = createContext<TableContextValue<any> | null>(null)

export function TableProvider<T extends RowData>({
  children,
  table
}: {
  children: ReactNode
  table: Table<T>
}) {
  return (
    <TableContext.Provider value={{ table }}>
      {children}
    </TableContext.Provider>
  )
}

export function useTableContext<T extends RowData>(): TableContextValue<T> {
  const context = useContext(TableContext)

  if (!context) {
    throw new Error('useTableContext must be used within TableProvider')
  }

  return context
}
