import { useState, useEffect } from 'react'
import { useTableContext } from '../context'
import { TableState, RowData } from '../../../types'

export function useTableState<T extends RowData>(): TableState<T> {
  const context = useTableContext<T>()

  if (!context) {
    throw new Error('useTableState must be used within TableProvider')
  }

  const { table } = context
  const [state, setState] = useState<TableState<T>>(() => table.getState())

  useEffect(() => {
    const unsubscribe = table.subscribe(setState)
    return unsubscribe
  }, [table])

  return state
}
