// ============ DATA TYPES ============

export type RowData = Record<string, any>

export type AccessorFn<T> = (row: T) => any

export type DeepKeys<T> = T extends object
  ? { [K in keyof T]: K extends string
      ? T[K] extends object
        ? `${K}` | `${K}.${DeepKeys<T[K]>}`
        : `${K}`
      : never
    }[keyof T]
  : never

// ============ COLUMN DEFINITION ============

export interface ColumnDef<T extends RowData> {
  // Identity
  id: string

  // Header
  header: string | ((context: HeaderContext<T>) => string | HTMLElement)
  footer?: string | ((context: FooterContext<T>) => string | HTMLElement)

  // Data accessor
  accessorKey?: DeepKeys<T> | (keyof T & string)
  accessorFn?: AccessorFn<T>

  // Cell rendering
  cell?: (context: CellContext<T>) => string | HTMLElement

  // Sorting
  enableSorting?: boolean
  sortingFn?: SortingFn<T> | BuiltInSortingFn
  sortDescFirst?: boolean
  invertSorting?: boolean
  sortUndefined?: 'first' | 'last' | false

  // Filtering
  enableFiltering?: boolean
  enableGlobalFilter?: boolean
  filterFn?: FilterFn<T> | BuiltInFilterFn

  // Sizing
  size?: number
  minSize?: number
  maxSize?: number
  enableResizing?: boolean

  // Visibility
  enableHiding?: boolean

  // Pinning
  enablePinning?: boolean

  // Meta
  meta?: Record<string, any>
}

export type BuiltInSortingFn =
  | 'alphanumeric'
  | 'alphanumericCaseSensitive'
  | 'text'
  | 'textCaseSensitive'
  | 'datetime'
  | 'basic'

export type BuiltInFilterFn =
  | 'includesString'
  | 'includesStringSensitive'
  | 'equalsString'
  | 'equalsStringSensitive'
  | 'arrIncludes'
  | 'arrIncludesAll'
  | 'arrIncludesSome'
  | 'equals'
  | 'weakEquals'
  | 'inNumberRange'
  | 'between'

// ============ SORTING ============

export interface SortingState {
  id: string
  desc: boolean
}

export type SortingStateArray = SortingState[]

export type SortingFn<T> = (
  rowA: Row<T>,
  rowB: Row<T>,
  columnId: string
) => number

export interface SortingOptions<T> {
  sorting?: SortingStateArray
  onSortingChange?: (sorting: SortingStateArray) => void
  enableSorting?: boolean
  enableMultiSort?: boolean
  enableSortingRemoval?: boolean
  manualSorting?: boolean
  sortDescFirst?: boolean
  maxMultiSortColCount?: number
  isMultiSortEvent?: (e: unknown) => boolean
  sortingFns?: Record<string, SortingFn<T>>
}

// ============ FILTERING ============

export interface ColumnFilter {
  id: string
  value: any
}

export type ColumnFiltersState = ColumnFilter[]

export type FilterFn<T> = (
  row: Row<T>,
  columnId: string,
  filterValue: any
) => boolean

export interface FilteringOptions<T> {
  columnFilters?: ColumnFiltersState
  onColumnFiltersChange?: (filters: ColumnFiltersState) => void
  globalFilter?: string
  onGlobalFilterChange?: (filter: string) => void
  enableFiltering?: boolean
  enableGlobalFilter?: boolean
  manualFiltering?: boolean
  filterFromLeafRows?: boolean
  maxLeafRowFilterDepth?: number
  filterFns?: Record<string, FilterFn<T>>
  globalFilterFn?: FilterFn<T> | BuiltInFilterFn
}

// ============ PAGINATION ============

export interface PaginationState {
  pageIndex: number
  pageSize: number
}

export interface PaginationOptions {
  pagination?: PaginationState
  onPaginationChange?: (pagination: PaginationState) => void
  enablePagination?: boolean
  manualPagination?: boolean
  pageCount?: number
  autoResetPageIndex?: boolean
}

// ============ ROW SELECTION ============

export type RowSelectionState = Record<string, boolean>

export interface RowSelectionOptions<T> {
  rowSelection?: RowSelectionState
  onRowSelectionChange?: (selection: RowSelectionState) => void
  enableRowSelection?: boolean | ((row: Row<T>) => boolean)
  enableMultiRowSelection?: boolean
  enableSubRowSelection?: boolean
}

// ============ EXPANSION ============

export type ExpandedState = Record<string, boolean> | true

export interface ExpansionOptions<T> {
  expanded?: ExpandedState
  onExpandedChange?: (expanded: ExpandedState) => void
  enableExpanding?: boolean
  getSubRows?: (row: T) => T[] | undefined
  manualExpanding?: boolean
  autoResetExpanded?: boolean
  paginateExpandedRows?: boolean
}

// ============ COLUMN VISIBILITY ============

export type ColumnVisibilityState = Record<string, boolean>

export interface ColumnVisibilityOptions {
  columnVisibility?: ColumnVisibilityState
  onColumnVisibilityChange?: (visibility: ColumnVisibilityState) => void
}

// ============ COLUMN ORDER ============

export type ColumnOrderState = string[]

export interface ColumnOrderOptions {
  columnOrder?: ColumnOrderState
  onColumnOrderChange?: (order: ColumnOrderState) => void
}

// ============ COLUMN SIZING ============

export interface ColumnSizingState {
  [columnId: string]: number
}

export interface ColumnSizingInfoState {
  startOffset: number | null
  startSize: number | null
  deltaOffset: number | null
  deltaPercentage: number | null
  isResizingColumn: string | false
  columnSizingStart: [string, number][]
}

export interface ColumnSizingOptions {
  columnSizing?: ColumnSizingState
  onColumnSizingChange?: (sizing: ColumnSizingState) => void
  columnSizingInfo?: ColumnSizingInfoState
  onColumnSizingInfoChange?: (info: ColumnSizingInfoState) => void
  enableColumnResizing?: boolean
  columnResizeMode?: 'onChange' | 'onEnd'
}

// ============ COLUMN PINNING ============

export interface ColumnPinningState {
  left?: string[]
  right?: string[]
}

export interface ColumnPinningOptions {
  columnPinning?: ColumnPinningState
  onColumnPinningChange?: (pinning: ColumnPinningState) => void
  enablePinning?: boolean
}

// ============ VIRTUALIZATION ============

export interface VirtualizationOptions {
  enableVirtualization?: boolean
  estimatedRowHeight?: number
  overscan?: number
  scrollingDelay?: number
}

export interface VirtualItem {
  index: number
  start: number
  end: number
  size: number
  key: string
}

export interface VirtualRowModel<T> {
  rows: Row<T>[]
  virtualItems: VirtualItem[]
  totalSize: number
  scrollToIndex: (index: number, options?: ScrollToOptions) => void
  scrollToOffset: (offset: number, options?: ScrollToOptions) => void
  measure: () => void
}

// ============ TABLE CONFIG ============

export interface TableConfig<T extends RowData>
  extends SortingOptions<T>,
    FilteringOptions<T>,
    PaginationOptions,
    RowSelectionOptions<T>,
    ExpansionOptions<T>,
    ColumnVisibilityOptions,
    ColumnOrderOptions,
    ColumnSizingOptions,
    ColumnPinningOptions,
    VirtualizationOptions {
  // Data
  data: T[]
  columns: ColumnDef<T>[]

  // Row ID
  getRowId?: (row: T, index: number, parent?: Row<T>) => string

  // Callbacks
  onRowClick?: (row: Row<T>, event: MouseEvent) => void
  onRowDoubleClick?: (row: Row<T>, event: MouseEvent) => void
  onCellClick?: (cell: Cell<T>, event: MouseEvent) => void
  onStateChange?: (state: TableState<T>) => void

  // Debug
  debugAll?: boolean
  debugTable?: boolean
  debugHeaders?: boolean
  debugColumns?: boolean
  debugRows?: boolean

  // Accessibility
  id?: string
  ariaLabel?: string
  ariaDescribedBy?: string
}

// ============ TABLE STATE ============

export interface TableState<T extends RowData> {
  sorting: SortingStateArray
  columnFilters: ColumnFiltersState
  globalFilter: string
  pagination: PaginationState
  rowSelection: RowSelectionState
  expanded: ExpandedState
  columnVisibility: ColumnVisibilityState
  columnOrder: ColumnOrderState
  columnSizing: ColumnSizingState
  columnSizingInfo: ColumnSizingInfoState
  columnPinning: ColumnPinningState
}

// ============ ROW ============

export interface Row<T extends RowData> {
  id: string
  index: number
  original: T
  depth: number
  parentId?: string
  subRows: Row<T>[]

  getValue<K extends keyof T>(columnId: K): T[K]
  getValue(columnId: string): any

  getVisibleCells(): Cell<T>[]
  getAllCells(): Cell<T>[]

  getIsSelected(): boolean
  getCanSelect(): boolean
  getCanMultiSelect(): boolean
  toggleSelected(value?: boolean): void

  getIsExpanded(): boolean
  getCanExpand(): boolean
  toggleExpanded(value?: boolean): void
  getIsAllParentsExpanded(): boolean

  getLeafRows(): Row<T>[]
  getParentRow(): Row<T> | undefined
  getParentRows(): Row<T>[]
}

// ============ CELL ============

export interface Cell<T extends RowData> {
  id: string
  row: Row<T>
  column: Column<T>

  getValue<V = any>(): V
  renderValue(): any
  renderCell(): string | HTMLElement

  getContext(): CellContext<T>
}

export interface CellContext<T extends RowData> {
  table: Table<T>
  column: Column<T>
  row: Row<T>
  cell: Cell<T>
  getValue<V = any>(): V
  renderValue(): any
}

// ============ COLUMN ============

export interface Column<T extends RowData> {
  id: string
  depth: number
  columnDef: ColumnDef<T>
  columns: Column<T>[]
  parent?: Column<T>

  // Sizing
  getSize(): number
  getStart(position?: 'left' | 'center' | 'right'): number
  getCanResize(): boolean
  getIsResizing(): boolean
  resetSize(): void

  // Visibility
  getIsVisible(): boolean
  getCanHide(): boolean
  toggleVisibility(value?: boolean): void

  // Sorting
  getIsSorted(): false | 'asc' | 'desc'
  getCanSort(): boolean
  getNextSortingOrder(): false | 'asc' | 'desc'
  toggleSorting(desc?: boolean, isMulti?: boolean): void
  clearSorting(): void
  getToggleSortingHandler(): (event: unknown) => void
  getSortIndex(): number
  getAutoSortingFn(): SortingFn<T> | undefined
  getAutoSortDir(): 'asc' | 'desc'

  // Filtering
  getCanFilter(): boolean
  getCanGlobalFilter(): boolean
  getFilterValue(): any
  setFilterValue(value: any): void
  getFilterFn(): FilterFn<T> | undefined
  getFilterIndex(): number

  // Pinning
  getIsPinned(): false | 'left' | 'right'
  getCanPin(): boolean
  pin(position: 'left' | 'right' | false): void

  // Leaf columns
  getLeafColumns(): Column<T>[]
  getFlatColumns(): Column<T>[]
}

// ============ HEADER ============

export interface Header<T extends RowData> {
  id: string
  index: number
  depth: number
  column: Column<T>
  headerGroup: HeaderGroup<T>
  subHeaders: Header<T>[]
  colSpan: number
  rowSpan: number
  isPlaceholder: boolean
  placeholderId?: string

  getContext(): HeaderContext<T>
  renderHeader(): string | HTMLElement

  getSize(): number
  getStart(position?: 'left' | 'center' | 'right'): number

  getLeafHeaders(): Header<T>[]

  // Resizing
  getResizeHandler(): (event: unknown) => void
}

export interface HeaderContext<T extends RowData> {
  table: Table<T>
  header: Header<T>
  column: Column<T>
}

export interface HeaderGroup<T extends RowData> {
  id: string
  depth: number
  headers: Header<T>[]
}

export interface FooterContext<T extends RowData> {
  table: Table<T>
  column: Column<T>
}

export interface FooterGroup<T extends RowData> {
  id: string
  depth: number
  headers: Header<T>[]
}

// ============ ROW MODEL ============

export interface RowModel<T extends RowData> {
  rows: Row<T>[]
  flatRows: Row<T>[]
  rowsById: Record<string, Row<T>>
}

// ============ TABLE INSTANCE ============

export interface Table<T extends RowData> {
  // Mount/unmount
  mount(container: HTMLElement): void
  unmount(): void
  isMounted(): boolean

  // State
  getState(): TableState<T>
  setState(updater: Partial<TableState<T>> | ((prev: TableState<T>) => Partial<TableState<T>>)): void
  subscribe(callback: (state: TableState<T>) => void): () => void

  // Data
  setData(data: T[]): void
  getData(): T[]

  // Columns
  getAllColumns(): Column<T>[]
  getAllFlatColumns(): Column<T>[]
  getAllLeafColumns(): Column<T>[]
  getVisibleFlatColumns(): Column<T>[]
  getVisibleLeafColumns(): Column<T>[]
  getLeftVisibleLeafColumns(): Column<T>[]
  getCenterVisibleLeafColumns(): Column<T>[]
  getRightVisibleLeafColumns(): Column<T>[]
  getColumn(columnId: string): Column<T> | undefined

  // Headers
  getHeaderGroups(): HeaderGroup<T>[]
  getLeftHeaderGroups(): HeaderGroup<T>[]
  getCenterHeaderGroups(): HeaderGroup<T>[]
  getRightHeaderGroups(): HeaderGroup<T>[]
  getFooterGroups(): FooterGroup<T>[]
  getFlatHeaders(): Header<T>[]
  getLeafHeaders(): Header<T>[]

  // Row Models
  getCoreRowModel(): RowModel<T>
  getRowModel(): RowModel<T>
  getPreFilteredRowModel(): RowModel<T>
  getFilteredRowModel(): RowModel<T>
  getPreSortedRowModel(): RowModel<T>
  getSortedRowModel(): RowModel<T>
  getPrePaginationRowModel(): RowModel<T>
  getPaginatedRowModel(): RowModel<T>
  getPreExpandedRowModel(): RowModel<T>
  getExpandedRowModel(): RowModel<T>
  getSelectedRowModel(): RowModel<T>
  getGroupedRowModel(): RowModel<T>
  getRow(id: string): Row<T> | undefined

  // Virtualization
  getVirtualRowModel(): VirtualRowModel<T>

  // Sorting
  getSorting(): SortingStateArray
  setSorting(updater: SortingStateArray | ((prev: SortingStateArray) => SortingStateArray)): void
  resetSorting(defaultState?: boolean): void
  getPreSortedRowModel(): RowModel<T>
  getSortedRowModel(): RowModel<T>

  // Filtering
  getColumnFilters(): ColumnFiltersState
  setColumnFilters(updater: ColumnFiltersState | ((prev: ColumnFiltersState) => ColumnFiltersState)): void
  getGlobalFilter(): string
  setGlobalFilter(filter: string): void
  resetColumnFilters(defaultState?: boolean): void
  resetGlobalFilter(defaultState?: boolean): void

  // Pagination
  getPagination(): PaginationState
  setPagination(updater: PaginationState | ((prev: PaginationState) => PaginationState)): void
  setPageIndex(index: number): void
  setPageSize(size: number): void
  getPageCount(): number
  getCanPreviousPage(): boolean
  getCanNextPage(): boolean
  previousPage(): void
  nextPage(): void
  firstPage(): void
  lastPage(): void
  resetPagination(defaultState?: boolean): void

  // Row Selection
  getRowSelection(): RowSelectionState
  setRowSelection(updater: RowSelectionState | ((prev: RowSelectionState) => RowSelectionState)): void
  toggleRowSelected(rowId: string, value?: boolean): void
  toggleAllRowsSelected(value?: boolean): void
  toggleAllPageRowsSelected(value?: boolean): void
  getIsAllRowsSelected(): boolean
  getIsSomeRowsSelected(): boolean
  getIsAllPageRowsSelected(): boolean
  getIsSomePageRowsSelected(): boolean
  getSelectedRowModel(): RowModel<T>
  getFilteredSelectedRowModel(): RowModel<T>
  getGroupedSelectedRowModel(): RowModel<T>
  resetRowSelection(defaultState?: boolean): void

  // Expansion
  getExpanded(): ExpandedState
  setExpanded(updater: ExpandedState | ((prev: ExpandedState) => ExpandedState)): void
  toggleRowExpanded(rowId: string, value?: boolean): void
  toggleAllRowsExpanded(value?: boolean): void
  getIsAllRowsExpanded(): boolean
  getIsSomeRowsExpanded(): boolean
  getCanSomeRowsExpand(): boolean
  resetExpanded(defaultState?: boolean): void

  // Column Visibility
  getColumnVisibility(): ColumnVisibilityState
  setColumnVisibility(updater: ColumnVisibilityState | ((prev: ColumnVisibilityState) => ColumnVisibilityState)): void
  toggleColumnVisibility(columnId: string, value?: boolean): void
  toggleAllColumnsVisible(value?: boolean): void
  getIsAllColumnsVisible(): boolean
  getIsSomeColumnsVisible(): boolean
  resetColumnVisibility(defaultState?: boolean): void

  // Column Order
  getColumnOrder(): ColumnOrderState
  setColumnOrder(updater: ColumnOrderState | ((prev: ColumnOrderState) => ColumnOrderState)): void
  resetColumnOrder(defaultState?: boolean): void

  // Column Sizing
  getColumnSizing(): ColumnSizingState
  setColumnSizing(updater: ColumnSizingState | ((prev: ColumnSizingState) => ColumnSizingState)): void
  getColumnSizingInfo(): ColumnSizingInfoState
  setColumnSizingInfo(updater: ColumnSizingInfoState | ((prev: ColumnSizingInfoState) => ColumnSizingInfoState)): void
  resetColumnSizing(defaultState?: boolean): void
  getTotalSize(): number
  getLeftTotalSize(): number
  getCenterTotalSize(): number
  getRightTotalSize(): number

  // Column Pinning
  getColumnPinning(): ColumnPinningState
  setColumnPinning(updater: ColumnPinningState | ((prev: ColumnPinningState) => ColumnPinningState)): void
  resetColumnPinning(defaultState?: boolean): void
  getIsSomeColumnsPinned(position?: 'left' | 'right'): boolean

  // Props getters
  getTableProps(): TableProps
  getTableHeadProps(): TableSectionProps
  getTableBodyProps(): TableSectionProps
  getTableFootProps(): TableSectionProps
  getHeaderGroupProps(headerGroup: HeaderGroup<T>): HeaderGroupProps
  getHeaderProps(header: Header<T>): HeaderProps
  getFooterProps(header: Header<T>): FooterProps
  getRowProps(row: Row<T>): RowProps
  getCellProps(cell: Cell<T>): CellProps

  // Export
  exportToCSV(options?: ExportOptions): string
  exportToJSON(options?: ExportOptions): string
  downloadCSV(filename?: string, options?: ExportOptions): void
  downloadJSON(filename?: string, options?: ExportOptions): void

  // Reset
  reset(): void

  // Cleanup
  destroy(): void
}

// ============ PROPS GETTERS ============

export interface TableProps {
  ref: (el: HTMLElement | null) => void
  role: 'table' | 'grid'
  'aria-label'?: string
  'aria-describedby'?: string
  'aria-rowcount': number
  'aria-colcount': number
  'data-tablekit': ''
}

export interface TableSectionProps {
  role: 'rowgroup'
}

export interface HeaderGroupProps {
  role: 'row'
}

export interface HeaderProps {
  ref: (el: HTMLElement | null) => void
  role: 'columnheader'
  scope: 'col'
  'aria-sort'?: 'ascending' | 'descending' | 'none'
  'aria-colindex': number
  colSpan?: number
  rowSpan?: number
  style?: {
    width?: string
    minWidth?: string
    maxWidth?: string
  }
  onClick?: (e: MouseEvent) => void
  onMouseDown?: (e: MouseEvent) => void
  onTouchStart?: (e: TouchEvent) => void
}

export interface FooterProps {
  role: 'cell'
  'aria-colindex': number
  colSpan?: number
}

export interface RowProps {
  ref: (el: HTMLElement | null) => void
  role: 'row'
  'aria-rowindex': number
  'aria-selected'?: boolean
  'aria-expanded'?: boolean
  'data-row-id': string
  'data-selected'?: ''
  'data-expanded'?: ''
  tabIndex?: number
  onClick?: (e: MouseEvent) => void
  onDoubleClick?: (e: MouseEvent) => void
  onKeyDown?: (e: KeyboardEvent) => void
}

export interface CellProps {
  ref: (el: HTMLElement | null) => void
  role: 'cell' | 'gridcell'
  'aria-colindex': number
  'data-column-id': string
  tabIndex?: number
  onClick?: (e: MouseEvent) => void
}

// ============ EXPORT ============

export interface ExportOptions {
  columns?: string[]
  includeHeaders?: boolean
  delimiter?: string
  filename?: string
  rows?: 'all' | 'filtered' | 'selected' | 'page'
  transform?: (value: any, columnId: string) => any
}

// ============ EVENTS ============

export type TableEvent =
  | 'stateChange'
  | 'sortingChange'
  | 'filterChange'
  | 'paginationChange'
  | 'selectionChange'
  | 'expansionChange'
  | 'visibilityChange'
  | 'orderChange'
  | 'sizingChange'
  | 'pinningChange'
  | 'rowClick'
  | 'rowDoubleClick'
  | 'cellClick'

export type TableEventHandler<T, E extends TableEvent> =
  E extends 'stateChange' ? (state: TableState<T>) => void :
  E extends 'sortingChange' ? (sorting: SortingStateArray) => void :
  E extends 'filterChange' ? (filters: ColumnFiltersState) => void :
  E extends 'paginationChange' ? (pagination: PaginationState) => void :
  E extends 'selectionChange' ? (selection: RowSelectionState) => void :
  E extends 'expansionChange' ? (expanded: ExpandedState) => void :
  E extends 'visibilityChange' ? (visibility: ColumnVisibilityState) => void :
  E extends 'orderChange' ? (order: ColumnOrderState) => void :
  E extends 'sizingChange' ? (sizing: ColumnSizingState) => void :
  E extends 'pinningChange' ? (pinning: ColumnPinningState) => void :
  E extends 'rowClick' ? (row: Row<T>, event: MouseEvent) => void :
  E extends 'rowDoubleClick' ? (row: Row<T>, event: MouseEvent) => void :
  E extends 'cellClick' ? (cell: Cell<T>, event: MouseEvent) => void :
  never
