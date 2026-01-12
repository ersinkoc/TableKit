import {
  Table as ITable,
  TableConfig,
  TableState,
  RowData,
  ColumnDef,
  Column,
  Row,
  Header,
  HeaderGroup,
  FooterGroup,
  RowModel,
  VirtualRowModel,
  SortingStateArray,
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  ExpandedState,
  ColumnVisibilityState,
  ColumnOrderState,
  ColumnSizingState,
  ColumnSizingInfoState,
  ColumnPinningState,
  TableProps,
  TableSectionProps,
  HeaderGroupProps,
  HeaderProps,
  FooterProps,
  RowProps,
  CellProps,
  ExportOptions
} from '../types'
import { createInitialState, createStateManager, StateManager } from './state'
import { Column as ColumnClass } from './column'
import { Row as RowClass } from './row'
import { Header as HeaderClass, HeaderGroup as HeaderGroupClass } from './header'
import { exportToCSV, exportToJSON, downloadCSV, downloadJSON } from '../utils/export'

export class Table<T extends RowData> implements ITable<T> {
  public options: TableConfig<T>
  private stateManager: StateManager<T>
  private data: T[]
  private columns: Column<T>[]
  private mountedContainer?: HTMLElement
  private getRowIdFn: (row: T, index: number, parent?: Row<T>) => string

  private rowModels: Map<string, RowModel<T>> = new Map()
  private rowsById: Map<string, Row<T>> = new Map()
  private columnsById: Map<string, Column<T>> = new Map()

  constructor(config: TableConfig<T>) {
    this.options = { ...config }
    this.data = [...config.data]
    this.getRowIdFn = config.getRowId ?? ((row, index) => `row-${index}`)

    // Initialize state manager
    this.stateManager = createStateManager(createInitialState<T>())

    // Build columns
    this.columns = this.buildColumns(config.columns, 0)

    // Build rows
    this.buildRows()

    // Set initial column visibility if provided
    if (config.columnVisibility) {
      this.stateManager.setState({ columnVisibility: config.columnVisibility })
    }

    // Set initial column order if provided
    if (config.columnOrder) {
      this.stateManager.setState({ columnOrder: config.columnOrder })
    }

    // Set initial column sizing if provided
    if (config.columnSizing) {
      this.stateManager.setState({ columnSizing: config.columnSizing })
    }

    // Set initial column pinning if provided
    if (config.columnPinning) {
      this.stateManager.setState({ columnPinning: config.columnPinning })
    }

    // Set initial sorting if provided
    if (config.sorting) {
      this.stateManager.setState({ sorting: config.sorting })
    }

    // Set initial pagination if provided
    if (config.pagination) {
      this.stateManager.setState({ pagination: config.pagination })
    }

    // Set initial row selection if provided
    if (config.rowSelection) {
      this.stateManager.setState({ rowSelection: config.rowSelection })
    }

    // Set initial expanded state if provided
    if (config.expanded) {
      this.stateManager.setState({ expanded: config.expanded })
    }

    // Set initial column filters if provided
    if (config.columnFilters) {
      this.stateManager.setState({ columnFilters: config.columnFilters })
    }

    // Set initial global filter if provided
    if (config.globalFilter !== undefined) {
      this.stateManager.setState({ globalFilter: config.globalFilter })
    }
  }

  mount(container: HTMLElement): void {
    this.mountedContainer = container
    // Mounting logic would be implemented here
  }

  unmount(): void {
    this.mountedContainer = undefined
  }

  isMounted(): boolean {
    return this.mountedContainer !== undefined
  }

  getState(): TableState<T> {
    return this.stateManager.getState()
  }

  setState(updater: Partial<TableState<T>> | ((prev: TableState<T>) => Partial<TableState<T>>)): void {
    this.stateManager.setState(updater)
    this.invalidateRowModels()
  }

  subscribe(callback: (state: TableState<T>) => void): () => void {
    return this.stateManager.subscribe(callback)
  }

  setData(data: T[]): void {
    this.data = [...data]
    this.buildRows()
    this.invalidateRowModels()
  }

  getData(): T[] {
    return [...this.data]
  }

  getAllColumns(): Column<T>[] {
    return [...this.columns]
  }

  getAllFlatColumns(): Column<T>[] {
    return this.columns.flatMap(col => col.getFlatColumns())
  }

  getAllLeafColumns(): Column<T>[] {
    return this.columns.flatMap(col => col.getLeafColumns())
  }

  getVisibleFlatColumns(): Column<T>[] {
    return this.getAllFlatColumns().filter(col => col.getIsVisible())
  }

  getVisibleLeafColumns(): Column<T>[] {
    return this.getAllLeafColumns().filter(col => col.getIsVisible())
  }

  getLeftVisibleLeafColumns(): Column<T>[] {
    const visibleColumns = this.getVisibleLeafColumns()
    const state = this.stateManager.getState()
    const leftPinned = state.columnPinning.left ?? []

    return visibleColumns
      .filter(col => leftPinned.includes(col.id))
      .sort((a, b) => leftPinned.indexOf(a.id) - leftPinned.indexOf(b.id))
  }

  getCenterVisibleLeafColumns(): Column<T>[] {
    const visibleColumns = this.getVisibleLeafColumns()
    const state = this.stateManager.getState()
    const leftPinned = state.columnPinning.left ?? []
    const rightPinned = state.columnPinning.right ?? []

    return visibleColumns
      .filter(col => !leftPinned.includes(col.id) && !rightPinned.includes(col.id))
  }

  getRightVisibleLeafColumns(): Column<T>[] {
    const visibleColumns = this.getVisibleLeafColumns()
    const state = this.stateManager.getState()
    const rightPinned = state.columnPinning.right ?? []

    return visibleColumns
      .filter(col => rightPinned.includes(col.id))
      .sort((a, b) => rightPinned.indexOf(a.id) - rightPinned.indexOf(b.id))
  }

  getColumn(columnId: string): Column<T> | undefined {
    return this.columnsById.get(columnId)
  }

  getHeaderGroups(): HeaderGroup<T>[] {
    const groups: HeaderGroup<T>[] = []
    const state = this.stateManager.getState()
    const maxDepth = this.getMaxDepth()

    for (let depth = 0; depth < maxDepth; depth++) {
      const group: HeaderGroup<T> = {
        id: `header-group-${depth}`,
        depth,
        headers: []
      }

      const buildHeaders = (columns: Column<T>[]) => {
        for (const column of columns) {
          if (column.depth === depth) {
            const header = new HeaderClass(
              this,
              `header-${column.id}`,
              group.headers.length,
              depth,
              column,
              group
            )
            group.headers.push(header)
          }

          if (column.columns.length > 0) {
            buildHeaders(column.columns)
          }
        }
      }

      buildHeaders(this.columns)
      groups.push(group)
    }

    return groups
  }

  getLeftHeaderGroups(): HeaderGroup<T>[] {
    return this.getHeaderGroups()
  }

  getCenterHeaderGroups(): HeaderGroup<T>[] {
    return this.getHeaderGroups()
  }

  getRightHeaderGroups(): HeaderGroup<T>[] {
    return this.getHeaderGroups()
  }

  getFooterGroups(): FooterGroup<T>[] {
    return []
  }

  getFlatHeaders(): Header<T>[] {
    return this.getHeaderGroups().flatMap(group => group.headers)
  }

  getLeafHeaders(): Header<T>[] {
    return this.getFlatHeaders().flatMap(header => header.getLeafHeaders())
  }

  getCoreRowModel(): RowModel<T> {
    const cacheKey = 'core'
    if (this.rowModels.has(cacheKey)) {
      return this.rowModels.get(cacheKey)!
    }

    const rows: Row<T>[] = []
    const flatRows: Row<T>[] = []
    const rowsById: Record<string, Row<T>> = {}

    for (let i = 0; i < this.data.length; i++) {
      const row = this.createRow(this.data[i], i, 0)
      rows.push(row)
      flatRows.push(...row.getLeafRows())
      rowsById[row.id] = row
    }

    const model = { rows, flatRows, rowsById }
    this.rowModels.set(cacheKey, model)
    return model
  }

  getRowModel(): RowModel<T> {
    return this.getCoreRowModel()
  }

  getPreFilteredRowModel(): RowModel<T> {
    return this.getCoreRowModel()
  }

  getFilteredRowModel(): RowModel<T> {
    const cacheKey = 'filtered'
    if (this.rowModels.has(cacheKey)) {
      return this.rowModels.get(cacheKey)!
    }

    const coreModel = this.getCoreRowModel()
    const state = this.stateManager.getState()
    const globalFilter = state.globalFilter

    let filteredRows = coreModel.rows

    // Apply column filters
    if (state.columnFilters.length > 0) {
      filteredRows = filteredRows.filter(row => {
        return state.columnFilters.every(filter => {
          const column = this.getColumn(filter.id)
          if (!column) return true

          const filterFn = column.getFilterFn() || this.getGlobalFilterFn()
          if (!filterFn) return true

          return filterFn(row, filter.id, filter.value)
        })
      })
    }

    // Apply global filter
    if (globalFilter) {
      const globalFilterFn = this.getGlobalFilterFn()
      if (globalFilterFn) {
        filteredRows = filteredRows.filter(row => globalFilterFn(row, '', globalFilter))
      }
    }

    const filteredFlatRows = filteredRows.flatMap(row => row.getLeafRows())
    const rowsById = filteredRows.reduce((acc, row) => {
      acc[row.id] = row
      return acc
    }, {} as Record<string, Row<T>>)

    const model = {
      rows: filteredRows,
      flatRows: filteredFlatRows,
      rowsById
    }

    this.rowModels.set(cacheKey, model)
    return model
  }

  getPreSortedRowModel(): RowModel<T> {
    return this.getFilteredRowModel()
  }

  getSortedRowModel(): RowModel<T> {
    const cacheKey = 'sorted'
    if (this.rowModels.has(cacheKey)) {
      return this.rowModels.get(cacheKey)!
    }

    const preSortedModel = this.getPreSortedRowModel()
    const state = this.stateManager.getState()
    const sorting = state.sorting

    if (sorting.length === 0) {
      this.rowModels.set(cacheKey, preSortedModel)
      return preSortedModel
    }

    const sortedRows = [...preSortedModel.rows].sort((rowA, rowB) => {
      for (const sort of sorting) {
        const column = this.getColumn(sort.id)
        if (!column) continue

        let sortFn: any = column.columnDef.sortingFn

        if (typeof sortFn === 'string') {
          // Built-in sorting function - would need to implement
          sortFn = (a: Row<T>, b: Row<T>, columnId: string) => {
            const aVal = a.getValue(columnId)
            const bVal = b.getValue(columnId)
            if (aVal === bVal) return 0
            if (aVal === undefined) return 1
            if (bVal === undefined) return -1
            if (aVal === null) return 1
            if (bVal === null) return -1
            return String(aVal).localeCompare(String(bVal), undefined, { numeric: true })
          }
        }

        if (sortFn) {
          const result = sortFn(rowA, rowB, sort.id)
          if (result !== 0) {
            return sort.desc ? -result : result
          }
        }
      }

      return 0
    })

    const sortedFlatRows = sortedRows.flatMap(row => row.getLeafRows())
    const rowsById = sortedRows.reduce((acc, row) => {
      acc[row.id] = row
      return acc
    }, {} as Record<string, Row<T>>)

    const model = {
      rows: sortedRows,
      flatRows: sortedFlatRows,
      rowsById
    }

    this.rowModels.set(cacheKey, model)
    return model
  }

  getPrePaginationRowModel(): RowModel<T> {
    return this.getSortedRowModel()
  }

  getPaginatedRowModel(): RowModel<T> {
    const cacheKey = 'paginated'
    if (this.rowModels.has(cacheKey)) {
      return this.rowModels.get(cacheKey)!
    }

    const prePaginationModel = this.getPrePaginationRowModel()
    const state = this.stateManager.getState()
    const pagination = state.pagination

    if (!this.options.enablePagination) {
      this.rowModels.set(cacheKey, prePaginationModel)
      return prePaginationModel
    }

    const start = pagination.pageIndex * pagination.pageSize
    const end = start + pagination.pageSize

    const paginatedRows = prePaginationModel.rows.slice(start, end)
    const paginatedFlatRows = paginatedRows.flatMap(row => row.getLeafRows())
    const rowsById = paginatedRows.reduce((acc, row) => {
      acc[row.id] = row
      return acc
    }, {} as Record<string, Row<T>>)

    const model = {
      rows: paginatedRows,
      flatRows: paginatedFlatRows,
      rowsById
    }

    this.rowModels.set(cacheKey, model)
    return model
  }

  getPreExpandedRowModel(): RowModel<T> {
    return this.getPaginatedRowModel()
  }

  getExpandedRowModel(): RowModel<T> {
    const cacheKey = 'expanded'
    if (this.rowModels.has(cacheKey)) {
      return this.rowModels.get(cacheKey)!
    }

    const preExpandedModel = this.getPreExpandedRowModel()
    const state = this.stateManager.getState()
    const expanded = state.expanded

    const expandedRows = preExpandedModel.rows.flatMap(row => {
      if (expanded === true || expanded[row.id]) {
        return [row, ...row.subRows]
      }
      return [row]
    })

    const expandedFlatRows = expandedRows.flatMap(row => row.getLeafRows())
    const rowsById = expandedRows.reduce((acc, row) => {
      acc[row.id] = row
      return acc
    }, {} as Record<string, Row<T>>)

    const model = {
      rows: expandedRows,
      flatRows: expandedFlatRows,
      rowsById
    }

    this.rowModels.set(cacheKey, model)
    return model
  }

  getSelectedRowModel(): RowModel<T> {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection

    const allRows = this.getExpandedRowModel()
    const selectedRows = allRows.rows.filter(row => rowSelection[row.id])
    const selectedFlatRows = selectedRows.flatMap(row => row.getLeafRows())
    const rowsById = selectedRows.reduce((acc, row) => {
      acc[row.id] = row
      return acc
    }, {} as Record<string, Row<T>>)

    return {
      rows: selectedRows,
      flatRows: selectedFlatRows,
      rowsById
    }
  }

  getGroupedRowModel(): RowModel<T> {
    return this.getExpandedRowModel()
  }

  getRow(id: string): Row<T> | undefined {
    return this.rowsById.get(id)
  }

  getVirtualRowModel(): VirtualRowModel<T> {
    const rowModel = this.getRowModel()
    const virtualItems: any[] = []
    const estimatedRowHeight = this.options.estimatedRowHeight ?? 40
    const overscan = this.options.overscan ?? 5

    let totalSize = rowModel.rows.length * estimatedRowHeight

    return {
      rows: rowModel.rows,
      virtualItems,
      totalSize,
      scrollToIndex: (index: number, options?: any) => {
        // Implementation would go here
      },
      scrollToOffset: (offset: number, options?: any) => {
        // Implementation would go here
      },
      measure: () => {
        // Implementation would go here
      }
    }
  }

  getSorting(): SortingStateArray {
    return this.stateManager.getState().sorting
  }

  setSorting(updater: SortingStateArray | ((prev: SortingStateArray) => SortingStateArray)): void {
    this.stateManager.setState({ sorting: updater })
  }

  resetSorting(defaultState?: boolean): void {
    this.stateManager.setState({ sorting: defaultState ? [] : [] })
  }

  getColumnFilters(): ColumnFiltersState {
    return this.stateManager.getState().columnFilters
  }

  setColumnFilters(updater: ColumnFiltersState | ((prev: ColumnFiltersState) => ColumnFiltersState)): void {
    this.stateManager.setState({ columnFilters: updater })
  }

  getGlobalFilter(): string {
    return this.stateManager.getState().globalFilter
  }

  setGlobalFilter(filter: string): void {
    this.stateManager.setState({ globalFilter: filter })
  }

  resetColumnFilters(defaultState?: boolean): void {
    this.stateManager.setState({ columnFilters: [] })
  }

  resetGlobalFilter(defaultState?: boolean): void {
    this.stateManager.setState({ globalFilter: '' })
  }

  getPagination(): PaginationState {
    return this.stateManager.getState().pagination
  }

  setPagination(updater: PaginationState | ((prev: PaginationState) => PaginationState)): void {
    this.stateManager.setState({ pagination: updater })
  }

  setPageIndex(index: number): void {
    const pagination = this.stateManager.getState().pagination
    this.stateManager.setState({ pagination: { ...pagination, pageIndex: index } })
  }

  setPageSize(size: number): void {
    const pagination = this.stateManager.getState().pagination
    this.stateManager.setState({ pagination: { ...pagination, pageSize: size } })
  }

  getPageCount(): number {
    const pagination = this.stateManager.getState().pagination
    const rowCount = this.getRowModel().rows.length
    return Math.ceil(rowCount / pagination.pageSize)
  }

  getCanPreviousPage(): boolean {
    const pagination = this.stateManager.getState().pagination
    return pagination.pageIndex > 0
  }

  getCanNextPage(): boolean {
    const pagination = this.stateManager.getState().pagination
    return (pagination.pageIndex + 1) * pagination.pageSize < this.getRowModel().rows.length
  }

  previousPage(): void {
    if (this.getCanPreviousPage()) {
      this.setPageIndex(this.getPagination().pageIndex - 1)
    }
  }

  nextPage(): void {
    if (this.getCanNextPage()) {
      this.setPageIndex(this.getPagination().pageIndex + 1)
    }
  }

  firstPage(): void {
    this.setPageIndex(0)
  }

  lastPage(): void {
    this.setPageIndex(this.getPageCount() - 1)
  }

  resetPagination(defaultState?: boolean): void {
    this.stateManager.setState({
      pagination: {
        pageIndex: 0,
        pageSize: 10
      }
    })
  }

  getRowSelection(): RowSelectionState {
    return this.stateManager.getState().rowSelection
  }

  setRowSelection(updater: RowSelectionState | ((prev: RowSelectionState) => RowSelectionState)): void {
    this.stateManager.setState({ rowSelection: updater })
  }

  toggleRowSelected(rowId: string, value?: boolean): void {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection
    const newValue = value ?? !rowSelection[rowId]

    const newSelection = {
      ...rowSelection,
      [rowId]: newValue
    }

    this.stateManager.setState({ rowSelection: newSelection })
  }

  toggleAllRowsSelected(value?: boolean): void {
    const state = this.stateManager.getState()
    const allRows = this.getRowModel().rows
    const newValue = value ?? !this.getIsAllRowsSelected()

    const newSelection: RowSelectionState = {}

    if (newValue) {
      for (const row of allRows) {
        if (row.getCanSelect()) {
          newSelection[row.id] = true
        }
      }
    }

    this.stateManager.setState({ rowSelection: newSelection })
  }

  toggleAllPageRowsSelected(value?: boolean): void {
    const state = this.stateManager.getState()
    const paginatedRows = this.getPaginatedRowModel().rows
    const newValue = value ?? !this.getIsAllPageRowsSelected()

    const newSelection = { ...state.rowSelection }

    if (newValue) {
      for (const row of paginatedRows) {
        if (row.getCanSelect()) {
          newSelection[row.id] = true
        }
      }
    } else {
      for (const row of paginatedRows) {
        delete newSelection[row.id]
      }
    }

    this.stateManager.setState({ rowSelection: newSelection })
  }

  getIsAllRowsSelected(): boolean {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection
    const allRows = this.getRowModel().rows

    const selectableRows = allRows.filter(row => row.getCanSelect())
    if (selectableRows.length === 0) return false

    return selectableRows.every(row => rowSelection[row.id])
  }

  getIsSomeRowsSelected(): boolean {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection
    const allRows = this.getRowModel().rows

    const selectableRows = allRows.filter(row => row.getCanSelect())
    return selectableRows.some(row => rowSelection[row.id])
  }

  getIsAllPageRowsSelected(): boolean {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection
    const paginatedRows = this.getPaginatedRowModel().rows

    const selectableRows = paginatedRows.filter(row => row.getCanSelect())
    if (selectableRows.length === 0) return false

    return selectableRows.every(row => rowSelection[row.id])
  }

  getIsSomePageRowsSelected(): boolean {
    const state = this.stateManager.getState()
    const rowSelection = state.rowSelection
    const paginatedRows = this.getPaginatedRowModel().rows

    const selectableRows = paginatedRows.filter(row => row.getCanSelect())
    return selectableRows.some(row => rowSelection[row.id])
  }

  resetRowSelection(defaultState?: boolean): void {
    this.stateManager.setState({ rowSelection: {} })
  }

  getExpanded(): ExpandedState {
    return this.stateManager.getState().expanded
  }

  setExpanded(updater: ExpandedState | ((prev: ExpandedState) => ExpandedState)): void {
    this.stateManager.setState({ expanded: updater })
  }

  toggleRowExpanded(rowId: string, value?: boolean): void {
    const state = this.stateManager.getState()
    const expanded = state.expanded
    const newValue = value ?? !(typeof expanded === 'object' && expanded[rowId])

    if (typeof expanded === 'object' && expanded !== null) {
      const newExpanded = { ...expanded, [rowId]: newValue }
      this.stateManager.setState({ expanded: newExpanded })
    }
  }

  toggleAllRowsExpanded(value?: boolean): void {
    const state = this.stateManager.getState()
    const allRows = this.getRowModel().rows
    const newValue = value ?? !this.getIsAllRowsExpanded()

    const newExpanded: Record<string, boolean> = {}

    if (newValue) {
      for (const row of allRows) {
        if (row.getCanExpand()) {
          newExpanded[row.id] = true
        }
      }
    }

    this.stateManager.setState({ expanded: newExpanded })
  }

  getIsAllRowsExpanded(): boolean {
    const state = this.stateManager.getState()
    const expanded = state.expanded
    const allRows = this.getRowModel().rows

    const expandableRows = allRows.filter(row => row.getCanExpand())
    if (expandableRows.length === 0) return false

    if (expanded === true) return true

    return expandableRows.every(row => expanded[row.id])
  }

  getIsSomeRowsExpanded(): boolean {
    const state = this.stateManager.getState()
    const expanded = state.expanded
    const allRows = this.getRowModel().rows

    const expandableRows = allRows.filter(row => row.getCanExpand())

    if (expanded === true) return true

    return expandableRows.some(row => expanded[row.id])
  }

  getCanSomeRowsExpand(): boolean {
    const allRows = this.getRowModel().rows
    return allRows.some(row => row.getCanExpand())
  }

  resetExpanded(defaultState?: boolean): void {
    this.stateManager.setState({ expanded: {} })
  }

  getColumnVisibility(): ColumnVisibilityState {
    return this.stateManager.getState().columnVisibility
  }

  setColumnVisibility(updater: ColumnVisibilityState | ((prev: ColumnVisibilityState) => ColumnVisibilityState)): void {
    this.stateManager.setState({ columnVisibility: updater })
  }

  toggleColumnVisibility(columnId: string, value?: boolean): void {
    const state = this.stateManager.getState()
    const columnVisibility = state.columnVisibility
    const newValue = value ?? !columnVisibility[columnId]

    this.stateManager.setState({
      columnVisibility: {
        ...columnVisibility,
        [columnId]: newValue
      }
    })
  }

  toggleAllColumnsVisible(value?: boolean): void {
    const allColumns = this.getAllFlatColumns()
    const newValue = value ?? !this.getIsAllColumnsVisible()

    const newVisibility: ColumnVisibilityState = {}

    for (const column of allColumns) {
      if (column.getCanHide()) {
        newVisibility[column.id] = newValue
      }
    }

    this.stateManager.setState({ columnVisibility: newVisibility })
  }

  getIsAllColumnsVisible(): boolean {
    const allColumns = this.getAllFlatColumns()
    const visibleColumns = allColumns.filter(col => col.getIsVisible())
    return allColumns.length > 0 && visibleColumns.length === allColumns.length
  }

  getIsSomeColumnsVisible(): boolean {
    const allColumns = this.getAllFlatColumns()
    const visibleColumns = allColumns.filter(col => col.getIsVisible())
    return visibleColumns.length > 0 && visibleColumns.length < allColumns.length
  }

  resetColumnVisibility(defaultState?: boolean): void {
    this.stateManager.setState({ columnVisibility: {} })
  }

  getColumnOrder(): ColumnOrderState {
    return this.stateManager.getState().columnOrder
  }

  setColumnOrder(updater: ColumnOrderState | ((prev: ColumnOrderState) => ColumnOrderState)): void {
    this.stateManager.setState({ columnOrder: updater })
  }

  resetColumnOrder(defaultState?: boolean): void {
    const allColumnIds = this.getAllFlatColumns().map(col => col.id)
    this.stateManager.setState({ columnOrder: allColumnIds })
  }

  getColumnSizing(): ColumnSizingState {
    return this.stateManager.getState().columnSizing
  }

  setColumnSizing(updater: ColumnSizingState | ((prev: ColumnSizingState) => ColumnSizingState)): void {
    this.stateManager.setState({ columnSizing: updater })
  }

  getColumnSizingInfo(): ColumnSizingInfoState {
    return this.stateManager.getState().columnSizingInfo
  }

  setColumnSizingInfo(updater: ColumnSizingInfoState | ((prev: ColumnSizingInfoState) => ColumnSizingInfoState)): void {
    this.stateManager.setState({ columnSizingInfo: updater })
  }

  resetColumnSizing(defaultState?: boolean): void {
    this.stateManager.setState({ columnSizing: {} })
  }

  getTotalSize(): number {
    const visibleColumns = this.getVisibleLeafColumns()
    return visibleColumns.reduce((sum, col) => sum + col.getSize(), 0)
  }

  getLeftTotalSize(): number {
    const leftColumns = this.getLeftVisibleLeafColumns()
    return leftColumns.reduce((sum, col) => sum + col.getSize(), 0)
  }

  getCenterTotalSize(): number {
    const centerColumns = this.getCenterVisibleLeafColumns()
    return centerColumns.reduce((sum, col) => sum + col.getSize(), 0)
  }

  getRightTotalSize(): number {
    const rightColumns = this.getRightVisibleLeafColumns()
    return rightColumns.reduce((sum, col) => sum + col.getSize(), 0)
  }

  getColumnPinning(): ColumnPinningState {
    return this.stateManager.getState().columnPinning
  }

  setColumnPinning(updater: ColumnPinningState | ((prev: ColumnPinningState) => ColumnPinningState)): void {
    this.stateManager.setState({ columnPinning: updater })
  }

  resetColumnPinning(defaultState?: boolean): void {
    this.stateManager.setState({ columnPinning: { left: [], right: [] } })
  }

  getIsSomeColumnsPinned(position?: 'left' | 'right'): boolean {
    const state = this.stateManager.getState()
    const columnPinning = state.columnPinning

    if (position === 'left') {
      return (columnPinning.left?.length ?? 0) > 0
    }

    if (position === 'right') {
      return (columnPinning.right?.length ?? 0) > 0
    }

    return (columnPinning.left?.length ?? 0) > 0 || (columnPinning.right?.length ?? 0) > 0
  }

  getTableProps(): TableProps {
    return {
      ref: () => {},
      role: 'table',
      'aria-label': this.options.ariaLabel,
      'aria-describedby': this.options.ariaDescribedBy,
      'aria-rowcount': this.getRowModel().rows.length,
      'aria-colcount': this.getVisibleLeafColumns().length,
      'data-tablekit': ''
    }
  }

  getTableHeadProps(): TableSectionProps {
    return {
      role: 'rowgroup'
    }
  }

  getTableBodyProps(): TableSectionProps {
    return {
      role: 'rowgroup'
    }
  }

  getTableFootProps(): TableSectionProps {
    return {
      role: 'rowgroup'
    }
  }

  getHeaderGroupProps(headerGroup: HeaderGroup<T>): HeaderGroupProps {
    return {
      role: 'row'
    }
  }

  getHeaderProps(header: Header<T>): HeaderProps {
    const column = header.column
    const isSorted = column.getIsSorted()

    return {
      ref: (el: HTMLElement | null) => {
        header.ref = el ? () => {} : undefined
      },
      role: 'columnheader',
      scope: 'col',
      'aria-colindex': header.index + 1,
      colSpan: header.colSpan,
      rowSpan: header.rowSpan,
      'aria-sort': isSorted === 'asc' ? 'ascending' : isSorted === 'desc' ? 'descending' : 'none',
      onClick: (e: MouseEvent) => {
        if (column.getCanSort()) {
          column.getToggleSortingHandler()(e)
        }
      },
      onMouseDown: (e: MouseEvent) => {
        if (column.getCanResize()) {
          header.getResizeHandler()(e)
        }
      },
      style: {
        width: `${header.getSize()}px`,
        minWidth: column.columnDef.minSize ? `${column.columnDef.minSize}px` : undefined,
        maxWidth: column.columnDef.maxSize ? `${column.columnDef.maxSize}px` : undefined
      }
    }
  }

  getFooterProps(header: Header<T>): FooterProps {
    return {
      role: 'cell',
      'aria-colindex': header.index + 1,
      colSpan: header.colSpan
    }
  }

  getRowProps(row: Row<T>): RowProps {
    return {
      ref: () => {},
      role: 'row',
      'aria-rowindex': row.index + 1,
      'aria-selected': row.getIsSelected() || undefined,
      'aria-expanded': row.getIsExpanded() || undefined,
      'data-row-id': row.id,
      'data-selected': row.getIsSelected() ? '' : undefined,
      'data-expanded': row.getIsExpanded() ? '' : undefined,
      tabIndex: row.getCanSelect() ? 0 : undefined,
      onClick: (e: MouseEvent) => {
        if (this.options.onRowClick) {
          this.options.onRowClick(row, e)
        }
      },
      onDoubleClick: (e: MouseEvent) => {
        if (this.options.onRowDoubleClick) {
          this.options.onRowDoubleClick(row, e)
        }
      }
    }
  }

  getCellProps(cell: Cell<T>): CellProps {
    return {
      ref: () => {},
      role: 'cell',
      'aria-colindex': cell.column.getLeafColumns().findIndex(c => c.id === cell.column.id) + 1,
      'data-column-id': cell.column.id,
      tabIndex: 0,
      onClick: (e: MouseEvent) => {
        if (this.options.onCellClick) {
          this.options.onCellClick(cell, e)
        }
      }
    }
  }

  exportToCSV(options?: ExportOptions): string {
    const rowModel = this.getRowModel()
    return exportToCSV<T>(rowModel.rows, this.getAllFlatColumns(), options)
  }

  exportToJSON(options?: ExportOptions): string {
    const rowModel = this.getRowModel()
    return exportToJSON<T>(rowModel.rows, options)
  }

  downloadCSV(filename?: string, options?: ExportOptions): void {
    const csv = this.exportToCSV(options)
    downloadCSV(csv, filename)
  }

  downloadJSON(filename?: string, options?: ExportOptions): void {
    const json = this.exportToJSON(options)
    downloadJSON(json, filename)
  }

  reset(): void {
    this.stateManager.reset()
  }

  destroy(): void {
    this.rowsById.clear()
    this.columnsById.clear()
    this.rowModels.clear()
    this.unmount()
  }

  private buildColumns(columnDefs: ColumnDef<T>[], depth: number): Column<T>[] {
    const columns: Column<T>[] = []

    for (const columnDef of columnDefs) {
      const column = new ColumnClass(
        this,
        this.stateManager,
        columnDef.id,
        depth,
        columnDef
      )

      columns.push(column)
      this.columnsById.set(column.id, column)

      if (columnDef.columns && columnDef.columns.length > 0) {
        column.columns = this.buildColumns(columnDef.columns, depth + 1)
        for (const child of column.columns) {
          child.parent = column
        }
      }
    }

    return columns
  }

  private buildRows(): void {
    this.rowsById.clear()

    for (let i = 0; i < this.data.length; i++) {
      const row = this.createRow(this.data[i], i, 0)
      this.rowsById.set(row.id, row)
    }
  }

  private createRow(data: T, index: number, depth: number, parent?: Row<T>, parentId?: string): Row<T> {
    const id = this.getRowIdFn(data, index, parent)
    const row = new RowClass(
      this,
      this.getAllFlatColumns()[0] || new ColumnClass(this, this.stateManager, 'temp', 0, { id: 'temp', header: '' }),
      id,
      index,
      data,
      depth,
      parentId,
      parent
    )

    if (this.options.getSubRows) {
      const subRowsData = this.options.getSubRows(data)
      if (subRowsData && subRowsData.length > 0) {
        row.subRows = subRowsData.map((subData, subIndex) =>
          this.createRow(subData, subIndex, depth + 1, row, id)
        )
      }
    }

    return row
  }

  private invalidateRowModels(): void {
    this.rowModels.clear()
  }

  private getMaxDepth(): number {
    const getDepth = (columns: Column<T>[]): number => {
      let maxDepth = 1

      for (const column of columns) {
        if (column.columns.length > 0) {
          maxDepth = Math.max(maxDepth, 1 + getDepth(column.columns))
        }
      }

      return maxDepth
    }

    return getDepth(this.columns)
  }

  private getGlobalFilterFn(): any {
    const state = this.stateManager.getState()
    const globalFilterFn = this.options.globalFilterFn

    if (typeof globalFilterFn === 'string') {
      // Built-in filter
      return (row: Row<T>, columnId: string, filterValue: any) => {
        const cellValue = row.getValue(columnId)
        if (cellValue === undefined || cellValue === null) return false

        const valueStr = String(cellValue).toLowerCase()
        const filterStr = String(filterValue).toLowerCase()

        return valueStr.includes(filterStr)
      }
    }

    return globalFilterFn
  }
}

export function createTable<T extends RowData>(config: TableConfig<T>): Table<T> {
  return new Table(config)
}
