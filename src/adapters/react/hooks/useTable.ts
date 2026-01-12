import { useMemo } from 'react'
import { useTableContext } from '../context'
import { TableConfig, RowData } from '../../../types'

export function useTable<T extends RowData>(config?: TableConfig<T>) {
  const context = useTableContext<T>()

  if (!context) {
    throw new Error('useTable must be used within TableProvider')
  }

  const { table } = context

  const result = useMemo(() => {
    return {
      // State
      state: table.getState(),

      // Row models
      rows: table.getRowModel().rows,
      flatRows: table.getRowModel().flatRows,
      headerGroups: table.getHeaderGroups(),
      footerGroups: table.getFooterGroups(),

      // Feature state
      sorting: table.getSorting(),
      columnFilters: table.getColumnFilters(),
      globalFilter: table.getGlobalFilter(),
      pagination: table.getPagination(),
      rowSelection: table.getRowSelection(),
      expanded: table.getExpanded(),
      columnVisibility: table.getColumnVisibility(),

      // Feature methods
      setSorting: table.setSorting.bind(table),
      setColumnFilters: table.setColumnFilters.bind(table),
      setGlobalFilter: table.setGlobalFilter.bind(table),
      setPagination: table.setPagination.bind(table),
      setRowSelection: table.setRowSelection.bind(table),
      setExpanded: table.setExpanded.bind(table),
      setColumnVisibility: table.setColumnVisibility.bind(table),

      // Pagination helpers
      pageCount: table.getPageCount(),
      canPreviousPage: table.getCanPreviousPage(),
      canNextPage: table.getCanNextPage(),
      previousPage: table.previousPage.bind(table),
      nextPage: table.nextPage.bind(table),
      firstPage: table.firstPage.bind(table),
      lastPage: table.lastPage.bind(table),
      setPageIndex: table.setPageIndex.bind(table),
      setPageSize: table.setPageSize.bind(table),

      // Selection helpers
      isAllRowsSelected: table.getIsAllRowsSelected(),
      isSomeRowsSelected: table.getIsSomeRowsSelected(),
      isAllPageRowsSelected: table.getIsAllPageRowsSelected(),
      isSomePageRowsSelected: table.getIsSomePageRowsSelected(),
      toggleAllRowsSelected: table.toggleAllRowsSelected.bind(table),
      toggleAllPageRowsSelected: table.toggleAllPageRowsSelected.bind(table),

      // Props getters
      getTableProps: table.getTableProps.bind(table),
      getTableHeadProps: table.getTableHeadProps.bind(table),
      getTableBodyProps: table.getTableBodyProps.bind(table),
      getTableFootProps: table.getTableFootProps.bind(table),
      getHeaderGroupProps: table.getHeaderGroupProps.bind(table),
      getHeaderProps: table.getHeaderProps.bind(table),
      getFooterProps: table.getFooterProps.bind(table),
      getRowProps: table.getRowProps.bind(table),
      getCellProps: table.getCellProps.bind(table),

      // Export
      exportToCSV: table.exportToCSV.bind(table),
      exportToJSON: table.exportToJSON.bind(table),
      downloadCSV: table.downloadCSV.bind(table),
      downloadJSON: table.downloadJSON.bind(table)
    }
  }, [table])

  return result
}
