import React from 'react'

export { TableProvider } from './context'
export { useTable } from './hooks/useTable'
export { useTableState } from './hooks/useTableState'
export { DataTable } from './components/DataTable'
export { Table } from './components/Table'
export { TableHeader } from './components/TableHeader'
export { TableBody } from './components/TableBody'
export { TableRow } from './components/TableRow'
export { TableCell } from './components/TableCell'
export { TablePagination } from './components/TablePagination'
export { TableSearch } from './components/TableSearch'
export { TableColumnVisibility } from './components/TableColumnVisibility'
export { VirtualTable } from './components/VirtualTable'

// React version check
const ReactVersion = React.version
const [majorStr] = ReactVersion.split('.')
const major = majorStr ? parseInt(majorStr, 10) : 0

if (major < 16) {
  throw new Error('@oxog/tablekit requires React 16.8 or later')
}
