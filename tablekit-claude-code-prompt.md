# TableKit - Headless Data Table with Sorting, Filtering, Pagination, and Virtualization

## Package Identity

- **NPM Package**: `@oxog/tablekit`
- **GitHub Repository**: `https://github.com/ersinkoc/tablekit`
- **Documentation Site**: `https://tablekit.oxog.dev`
- **License**: MIT
- **Author**: Ersin KOÇ
- **Created**: 2025-12-30

**NO social media, Discord, email, or external links.**

## Package Description

Zero-dependency headless data table with sorting, filtering, pagination, and virtualization.

TableKit is a lightweight, framework-agnostic library for building powerful data tables in web applications. Features flexible column definitions with custom accessors and renderers, single and multi-column sorting with custom sort functions, column filtering with built-in filter types, global search across all columns, client and server-side pagination, single and multi-row selection with conditional selection, column visibility toggle, column resizing with drag handles, column reordering via drag and drop, row expansion for nested content, virtualization for large datasets with 100K+ rows, export to CSV and JSON formats, full keyboard navigation, complete WAI-ARIA accessibility, headless architecture with props getters for unlimited customization, and comprehensive React integration with useTable hook and DataTable, Table components—all under 5KB with zero runtime dependencies.

---

## NON-NEGOTIABLE RULES

These rules are ABSOLUTE and must be followed without exception:

### 1. ZERO DEPENDENCIES
```json
{
  "dependencies": {}  // MUST BE EMPTY - NO EXCEPTIONS
}
```
Implement EVERYTHING from scratch. No runtime dependencies allowed.

### 2. 100% TEST COVERAGE & 100% SUCCESS RATE
- Every line of code must be tested
- Every branch must be tested
- All tests must pass (100% success rate)
- Use Vitest for testing
- Coverage report must show 100%

### 3. DEVELOPMENT WORKFLOW
Create these documents FIRST, before any code:
1. **SPECIFICATION.md** - Complete package specification
2. **IMPLEMENTATION.md** - Architecture and design decisions
3. **TASKS.md** - Ordered task list with dependencies

Only after these documents are complete, implement the code following TASKS.md sequentially.

### 4. TYPESCRIPT STRICT MODE
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true
  }
}
```

### 5. NO EXTERNAL LINKS
- ❌ No social media (Twitter, LinkedIn, etc.)
- ❌ No Discord/Slack links
- ❌ No email addresses
- ❌ No donation/sponsor links
- ✅ Only GitHub repo and documentation site allowed

### 6. BUNDLE SIZE TARGET
- Core package: < 5KB minified + gzipped
- With React adapter: < 7KB
- Tree-shakeable

---

## CORE TYPES

```typescript
// ============ DATA TYPES ============

type RowData = Record<string, any>

type AccessorFn<T> = (row: T) => any

type DeepKeys<T> = T extends object
  ? { [K in keyof T]: K extends string
      ? T[K] extends object
        ? `${K}` | `${K}.${DeepKeys<T[K]>}`
        : `${K}`
      : never
    }[keyof T]
  : never

// ============ COLUMN DEFINITION ============

interface ColumnDef<T extends RowData> {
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

type BuiltInSortingFn =
  | 'alphanumeric'
  | 'alphanumericCaseSensitive'
  | 'text'
  | 'textCaseSensitive'
  | 'datetime'
  | 'basic'

type BuiltInFilterFn =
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

interface SortingState {
  id: string
  desc: boolean
}[]

type SortingFn<T> = (
  rowA: Row<T>,
  rowB: Row<T>,
  columnId: string
) => number

interface SortingOptions<T> {
  sorting?: SortingState
  onSortingChange?: (sorting: SortingState) => void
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

interface ColumnFilter {
  id: string
  value: any
}

type ColumnFiltersState = ColumnFilter[]

type FilterFn<T> = (
  row: Row<T>,
  columnId: string,
  filterValue: any
) => boolean

interface FilteringOptions<T> {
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

interface PaginationState {
  pageIndex: number
  pageSize: number
}

interface PaginationOptions {
  pagination?: PaginationState
  onPaginationChange?: (pagination: PaginationState) => void
  enablePagination?: boolean
  manualPagination?: boolean
  pageCount?: number
  autoResetPageIndex?: boolean
}

// ============ ROW SELECTION ============

type RowSelectionState = Record<string, boolean>

interface RowSelectionOptions<T> {
  rowSelection?: RowSelectionState
  onRowSelectionChange?: (selection: RowSelectionState) => void
  enableRowSelection?: boolean | ((row: Row<T>) => boolean)
  enableMultiRowSelection?: boolean
  enableSubRowSelection?: boolean
}

// ============ EXPANSION ============

type ExpandedState = Record<string, boolean> | true

interface ExpansionOptions<T> {
  expanded?: ExpandedState
  onExpandedChange?: (expanded: ExpandedState) => void
  enableExpanding?: boolean
  getSubRows?: (row: T) => T[] | undefined
  manualExpanding?: boolean
  autoResetExpanded?: boolean
  paginateExpandedRows?: boolean
}

// ============ COLUMN VISIBILITY ============

type ColumnVisibilityState = Record<string, boolean>

interface ColumnVisibilityOptions {
  columnVisibility?: ColumnVisibilityState
  onColumnVisibilityChange?: (visibility: ColumnVisibilityState) => void
}

// ============ COLUMN ORDER ============

type ColumnOrderState = string[]

interface ColumnOrderOptions {
  columnOrder?: ColumnOrderState
  onColumnOrderChange?: (order: ColumnOrderState) => void
}

// ============ COLUMN SIZING ============

interface ColumnSizingState {
  [columnId: string]: number
}

interface ColumnSizingInfoState {
  startOffset: number | null
  startSize: number | null
  deltaOffset: number | null
  deltaPercentage: number | null
  isResizingColumn: string | false
  columnSizingStart: [string, number][]
}

interface ColumnSizingOptions {
  columnSizing?: ColumnSizingState
  onColumnSizingChange?: (sizing: ColumnSizingState) => void
  columnSizingInfo?: ColumnSizingInfoState
  onColumnSizingInfoChange?: (info: ColumnSizingInfoState) => void
  enableColumnResizing?: boolean
  columnResizeMode?: 'onChange' | 'onEnd'
}

// ============ COLUMN PINNING ============

interface ColumnPinningState {
  left?: string[]
  right?: string[]
}

interface ColumnPinningOptions {
  columnPinning?: ColumnPinningState
  onColumnPinningChange?: (pinning: ColumnPinningState) => void
  enablePinning?: boolean
}

// ============ VIRTUALIZATION ============

interface VirtualizationOptions {
  enableVirtualization?: boolean
  estimatedRowHeight?: number
  overscan?: number
  scrollingDelay?: number
}

interface VirtualItem {
  index: number
  start: number
  end: number
  size: number
  key: string
}

interface VirtualRowModel<T> {
  rows: Row<T>[]
  virtualItems: VirtualItem[]
  totalSize: number
  scrollToIndex: (index: number, options?: ScrollToOptions) => void
  scrollToOffset: (offset: number, options?: ScrollToOptions) => void
  measure: () => void
}

// ============ TABLE CONFIG ============

interface TableConfig<T extends RowData>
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

interface TableState<T extends RowData> {
  sorting: SortingState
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

interface Row<T extends RowData> {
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

interface Cell<T extends RowData> {
  id: string
  row: Row<T>
  column: Column<T>
  
  getValue<V = any>(): V
  renderValue(): any
  renderCell(): string | HTMLElement
  
  getContext(): CellContext<T>
}

interface CellContext<T extends RowData> {
  table: Table<T>
  column: Column<T>
  row: Row<T>
  cell: Cell<T>
  getValue<V = any>(): V
  renderValue(): any
}

// ============ COLUMN ============

interface Column<T extends RowData> {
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
  getAutoSortingFn(): SortingFn<T>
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

interface Header<T extends RowData> {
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

interface HeaderContext<T extends RowData> {
  table: Table<T>
  header: Header<T>
  column: Column<T>
}

interface HeaderGroup<T extends RowData> {
  id: string
  depth: number
  headers: Header<T>[]
}

interface FooterContext<T extends RowData> {
  table: Table<T>
  column: Column<T>
}

interface FooterGroup<T extends RowData> {
  id: string
  depth: number
  headers: Header<T>[]
}

// ============ ROW MODEL ============

interface RowModel<T extends RowData> {
  rows: Row<T>[]
  flatRows: Row<T>[]
  rowsById: Record<string, Row<T>>
}

// ============ TABLE INSTANCE ============

interface Table<T extends RowData> {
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
  getSorting(): SortingState
  setSorting(updater: SortingState | ((prev: SortingState) => SortingState)): void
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

interface TableProps {
  ref: (el: HTMLElement | null) => void
  role: 'table' | 'grid'
  'aria-label'?: string
  'aria-describedby'?: string
  'aria-rowcount': number
  'aria-colcount': number
  'data-tablekit': ''
}

interface TableSectionProps {
  role: 'rowgroup'
}

interface HeaderGroupProps {
  role: 'row'
}

interface HeaderProps {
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

interface FooterProps {
  role: 'cell'
  'aria-colindex': number
  colSpan?: number
}

interface RowProps {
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

interface CellProps {
  ref: (el: HTMLElement | null) => void
  role: 'cell' | 'gridcell'
  'aria-colindex': number
  'data-column-id': string
  tabIndex?: number
  onClick?: (e: MouseEvent) => void
}

// ============ EXPORT ============

interface ExportOptions {
  columns?: string[]
  includeHeaders?: boolean
  delimiter?: string
  filename?: string
  rows?: 'all' | 'filtered' | 'selected' | 'page'
  transform?: (value: any, columnId: string) => any
}

// ============ EVENTS ============

type TableEvent =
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

type TableEventHandler<T, E extends TableEvent> =
  E extends 'stateChange' ? (state: TableState<T>) => void :
  E extends 'sortingChange' ? (sorting: SortingState) => void :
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
```

---

## FACTORY FUNCTION

```typescript
import { createTable } from '@oxog/tablekit'

// ===== BASIC USAGE =====

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
    { id: 'role', header: 'Role', accessorKey: 'role' },
  ],
})

table.mount(document.getElementById('table'))


// ===== FULL CONFIGURATION =====

interface User {
  id: string
  name: string
  email: string
  role: string
  status: 'active' | 'inactive'
  createdAt: Date
}

const table = createTable<User>({
  // Data
  data: users,
  columns: [
    {
      id: 'select',
      header: ({ table }) => {
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = table.getIsAllRowsSelected()
        checkbox.indeterminate = table.getIsSomeRowsSelected()
        checkbox.onchange = () => table.toggleAllRowsSelected()
        return checkbox
      },
      cell: ({ row }) => {
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = row.getIsSelected()
        checkbox.disabled = !row.getCanSelect()
        checkbox.onchange = () => row.toggleSelected()
        return checkbox
      },
      enableSorting: false,
      enableFiltering: false,
      size: 40,
    },
    {
      id: 'name',
      header: 'Name',
      accessorKey: 'name',
      enableSorting: true,
      enableFiltering: true,
    },
    {
      id: 'email',
      header: 'Email',
      accessorKey: 'email',
      enableSorting: true,
      enableFiltering: true,
    },
    {
      id: 'role',
      header: 'Role',
      accessorKey: 'role',
      filterFn: 'equals',
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: ({ getValue }) => {
        const status = getValue<string>()
        const span = document.createElement('span')
        span.className = `status status-${status}`
        span.textContent = status
        return span
      },
    },
    {
      id: 'createdAt',
      header: 'Created',
      accessorKey: 'createdAt',
      cell: ({ getValue }) => getValue<Date>().toLocaleDateString(),
      sortingFn: 'datetime',
    },
  ],
  
  // Row ID
  getRowId: (row) => row.id,
  
  // Sorting
  enableSorting: true,
  enableMultiSort: true,
  sorting: [{ id: 'name', desc: false }],
  onSortingChange: (sorting) => console.log('Sort:', sorting),
  
  // Filtering
  enableFiltering: true,
  enableGlobalFilter: true,
  globalFilter: '',
  onGlobalFilterChange: (filter) => console.log('Search:', filter),
  
  // Pagination
  enablePagination: true,
  pagination: { pageIndex: 0, pageSize: 10 },
  onPaginationChange: (pagination) => console.log('Page:', pagination),
  
  // Selection
  enableRowSelection: true,
  enableMultiRowSelection: true,
  onRowSelectionChange: (selection) => console.log('Selected:', selection),
  
  // Column features
  enableColumnResizing: true,
  columnResizeMode: 'onChange',
  
  // Callbacks
  onRowClick: (row) => console.log('Clicked:', row.original),
  
  // Accessibility
  ariaLabel: 'Users table',
})
```

---

## SORTING

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    {
      id: 'name',
      header: 'Name',
      accessorKey: 'name',
      enableSorting: true,
    },
    {
      id: 'age',
      header: 'Age',
      accessorKey: 'age',
      sortingFn: 'basic',  // Numeric sorting
    },
    {
      id: 'email',
      header: 'Email',
      accessorKey: 'email',
      enableSorting: false,  // Disable for this column
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      // Custom sort function
      sortingFn: (rowA, rowB, columnId) => {
        const order = ['pending', 'active', 'completed']
        const a = rowA.getValue(columnId)
        const b = rowB.getValue(columnId)
        return order.indexOf(a) - order.indexOf(b)
      },
    },
    {
      id: 'createdAt',
      header: 'Created',
      accessorKey: 'createdAt',
      sortingFn: 'datetime',
      sortDescFirst: true,  // Default to desc
    },
  ],
  
  // Global sorting options
  enableSorting: true,
  enableMultiSort: true,
  enableSortingRemoval: true,  // Allow removing sort
  maxMultiSortColCount: 3,      // Max 3 columns
  sortDescFirst: false,         // Default asc first
  
  // Initial state
  sorting: [{ id: 'name', desc: false }],
  
  // Callback
  onSortingChange: (sorting) => {
    console.log('Sorting changed:', sorting)
  },
})


// ============ SORTING METHODS ============

// Get current sorting
const sorting = table.getSorting()
// [{ id: 'name', desc: false }]

// Set sorting
table.setSorting([{ id: 'age', desc: true }])

// Update with function
table.setSorting(prev => [...prev, { id: 'email', desc: false }])

// Reset to initial/default
table.resetSorting()


// ============ COLUMN METHODS ============

const column = table.getColumn('name')

// Check sort state
column.getIsSorted()        // false | 'asc' | 'desc'
column.getCanSort()         // true/false
column.getSortIndex()       // Position in multi-sort (-1 if not sorted)

// Toggle sorting
column.toggleSorting()              // Toggle asc/desc/none
column.toggleSorting(true)          // Force desc
column.toggleSorting(false)         // Force asc
column.toggleSorting(undefined, true)  // Multi-sort mode (append)

// Clear this column's sort
column.clearSorting()

// Get handler for onClick
const handler = column.getToggleSortingHandler()
// Use: header.onclick = handler


// ============ BUILT-IN SORTING FUNCTIONS ============

/*
'alphanumeric'           - Natural alphanumeric (1, 2, 10 vs 1, 10, 2)
'alphanumericCaseSensitive' - Case-sensitive alphanumeric
'text'                   - Case-insensitive text
'textCaseSensitive'      - Case-sensitive text
'datetime'               - Date comparison
'basic'                  - Basic numeric comparison
*/


// ============ SERVER-SIDE SORTING ============

const table = createTable({
  data: serverData,
  columns: [...],
  
  manualSorting: true,  // Don't sort client-side
  
  onSortingChange: async (sorting) => {
    const data = await fetchSortedData(sorting)
    table.setData(data)
  },
})
```

---

## FILTERING

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    {
      id: 'name',
      header: 'Name',
      accessorKey: 'name',
      enableFiltering: true,
      filterFn: 'includesString',  // Default
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      filterFn: 'equals',  // Exact match
    },
    {
      id: 'age',
      header: 'Age',
      accessorKey: 'age',
      filterFn: 'inNumberRange',  // Filter value: [min, max]
    },
    {
      id: 'tags',
      header: 'Tags',
      accessorKey: 'tags',
      filterFn: 'arrIncludesSome',  // Array contains some
    },
    {
      id: 'email',
      header: 'Email',
      accessorKey: 'email',
      // Custom filter
      filterFn: (row, columnId, filterValue) => {
        const email = row.getValue<string>(columnId)
        return email.endsWith(filterValue)
      },
    },
  ],
  
  // Global options
  enableFiltering: true,
  enableGlobalFilter: true,
  
  // Initial state
  columnFilters: [
    { id: 'status', value: 'active' },
  ],
  globalFilter: '',
  
  // Callbacks
  onColumnFiltersChange: (filters) => console.log('Filters:', filters),
  onGlobalFilterChange: (filter) => console.log('Search:', filter),
  
  // Global filter function
  globalFilterFn: 'includesString',
})


// ============ COLUMN FILTERING ============

// Get all column filters
const filters = table.getColumnFilters()
// [{ id: 'status', value: 'active' }]

// Set all filters
table.setColumnFilters([
  { id: 'status', value: 'active' },
  { id: 'age', value: [18, 65] },
])

// Reset filters
table.resetColumnFilters()


// ============ INDIVIDUAL COLUMN FILTER ============

const column = table.getColumn('name')

// Get filter value
column.getFilterValue()  // current value or undefined

// Set filter value
column.setFilterValue('John')

// Clear filter
column.setFilterValue(undefined)

// Check if can filter
column.getCanFilter()


// ============ GLOBAL FILTERING ============

// Set global filter
table.setGlobalFilter('search term')

// Get global filter
table.getGlobalFilter()

// Reset
table.resetGlobalFilter()


// ============ BUILT-IN FILTER FUNCTIONS ============

/*
'includesString'         - Case-insensitive string includes
'includesStringSensitive' - Case-sensitive string includes
'equalsString'           - Case-insensitive string equals
'equalsStringSensitive'  - Case-sensitive string equals
'arrIncludes'            - Array includes value
'arrIncludesAll'         - Array includes all values
'arrIncludesSome'        - Array includes some values
'equals'                 - Strict equality
'weakEquals'             - Loose equality (==)
'inNumberRange'          - Number in [min, max] range
'between'                - Value between two bounds
*/


// ============ CUSTOM GLOBAL FILTER ============

const table = createTable({
  // Search across name and email only
  globalFilterFn: (row, columnId, filterValue) => {
    const searchable = ['name', 'email']
    if (!searchable.includes(columnId)) return true
    
    const value = row.getValue<string>(columnId)
    return value?.toLowerCase().includes(filterValue.toLowerCase())
  },
})


// ============ SERVER-SIDE FILTERING ============

const table = createTable({
  data: serverData,
  columns: [...],
  
  manualFiltering: true,  // Don't filter client-side
  
  onColumnFiltersChange: async (filters) => {
    const data = await fetchFilteredData(filters)
    table.setData(data)
  },
  
  onGlobalFilterChange: async (filter) => {
    const data = await searchData(filter)
    table.setData(data)
  },
})
```

---

## PAGINATION

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [...],
  
  enablePagination: true,
  
  pagination: {
    pageIndex: 0,
    pageSize: 10,
  },
  
  onPaginationChange: (pagination) => {
    console.log('Page:', pagination.pageIndex + 1)
    console.log('Size:', pagination.pageSize)
  },
})


// ============ NAVIGATION ============

// Go to pages
table.nextPage()
table.previousPage()
table.firstPage()
table.lastPage()

// Go to specific page
table.setPageIndex(5)

// Change page size
table.setPageSize(25)


// ============ STATE ============

// Get current pagination
const { pageIndex, pageSize } = table.getPagination()

// Check navigation availability
table.getCanNextPage()      // true/false
table.getCanPreviousPage()  // true/false


// ============ PAGE INFO ============

const pageCount = table.getPageCount()
const totalRows = table.getFilteredRowModel().rows.length
const { pageIndex, pageSize } = table.getPagination()

const startRow = pageIndex * pageSize + 1
const endRow = Math.min((pageIndex + 1) * pageSize, totalRows)

console.log(`Showing ${startRow}-${endRow} of ${totalRows}`)
// "Showing 1-10 of 100"


// ============ GET PAGINATED ROWS ============

const paginatedRows = table.getPaginatedRowModel().rows
// Only rows for current page


// ============ RESET ============

table.resetPagination()


// ============ SERVER-SIDE PAGINATION ============

const table = createTable({
  data: [],  // Will be populated from server
  columns: [...],
  
  manualPagination: true,  // Don't paginate client-side
  pageCount: 0,            // Total pages from server
  
  pagination: {
    pageIndex: 0,
    pageSize: 10,
  },
  
  onPaginationChange: async (pagination) => {
    const { data, totalPages } = await fetchPage(
      pagination.pageIndex,
      pagination.pageSize
    )
    
    table.setData(data)
    // Update page count if changed
  },
})

// When data loads
async function loadData() {
  const { data, totalPages, totalRows } = await fetchPage(0, 10)
  table.setData(data)
  // You may need to track totalPages/totalRows externally
}
```

---

## ROW SELECTION

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    {
      id: 'select',
      header: ({ table }) => {
        // Select all checkbox
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = table.getIsAllRowsSelected()
        checkbox.indeterminate = table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()
        checkbox.addEventListener('change', () => {
          table.toggleAllRowsSelected()
        })
        return checkbox
      },
      cell: ({ row }) => {
        // Row checkbox
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = row.getIsSelected()
        checkbox.disabled = !row.getCanSelect()
        checkbox.addEventListener('change', () => {
          row.toggleSelected()
        })
        return checkbox
      },
      size: 40,
      enableSorting: false,
      enableFiltering: false,
    },
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
  ],
  
  enableRowSelection: true,
  enableMultiRowSelection: true,
  
  // Conditional selection
  enableRowSelection: (row) => row.original.status !== 'locked',
  
  // Initial selection
  rowSelection: {},
  
  onRowSelectionChange: (selection) => {
    console.log('Selected IDs:', Object.keys(selection))
  },
})


// ============ TABLE METHODS ============

// Get selection state
const selection = table.getRowSelection()
// { 'row-1': true, 'row-3': true }

// Set selection
table.setRowSelection({ 'row-1': true, 'row-2': true })

// Toggle specific row
table.toggleRowSelected('row-1')
table.toggleRowSelected('row-1', true)   // Select
table.toggleRowSelected('row-1', false)  // Deselect

// Select/deselect all
table.toggleAllRowsSelected()
table.toggleAllRowsSelected(true)   // Select all
table.toggleAllRowsSelected(false)  // Deselect all

// Select/deselect current page only
table.toggleAllPageRowsSelected()

// Check states
table.getIsAllRowsSelected()
table.getIsSomeRowsSelected()
table.getIsAllPageRowsSelected()
table.getIsSomePageRowsSelected()

// Reset
table.resetRowSelection()


// ============ ROW METHODS ============

const row = table.getRow('row-1')

row.getIsSelected()
row.getCanSelect()
row.getCanMultiSelect()
row.toggleSelected()
row.toggleSelected(true)   // Select
row.toggleSelected(false)  // Deselect


// ============ GET SELECTED DATA ============

// Get selected row models
const selectedRows = table.getSelectedRowModel().rows

// Get selected original data
const selectedData = selectedRows.map(row => row.original)

// Get filtered selected rows
const filteredSelectedRows = table.getFilteredSelectedRowModel().rows


// ============ SINGLE SELECTION ============

const table = createTable({
  enableRowSelection: true,
  enableMultiRowSelection: false,  // Single selection only
})


// ============ SELECTION WITH SHIFT-CLICK ============

// Built-in: Shift+click selects range
// This is handled automatically when enableMultiRowSelection is true
```

---

## COLUMN VISIBILITY

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name', enableHiding: false },  // Cannot hide
    { id: 'email', header: 'Email', accessorKey: 'email' },
    { id: 'phone', header: 'Phone', accessorKey: 'phone', enableHiding: true },
    { id: 'address', header: 'Address', accessorKey: 'address', enableHiding: true },
    { id: 'notes', header: 'Notes', accessorKey: 'notes', enableHiding: true },
  ],
  
  // Initial visibility
  columnVisibility: {
    phone: true,
    address: false,  // Hidden initially
    notes: false,    // Hidden initially
  },
  
  onColumnVisibilityChange: (visibility) => {
    console.log('Visibility:', visibility)
    // Save to localStorage, etc.
  },
})


// ============ TOGGLE VISIBILITY ============

const column = table.getColumn('phone')

// Toggle
column.toggleVisibility()
column.toggleVisibility(true)   // Show
column.toggleVisibility(false)  // Hide

// Check state
column.getIsVisible()
column.getCanHide()


// ============ BULK OPERATIONS ============

// Set multiple
table.setColumnVisibility({
  phone: true,
  address: true,
  notes: false,
})

// Show all
table.toggleAllColumnsVisible(true)

// Hide all (that can be hidden)
table.toggleAllColumnsVisible(false)

// Check states
table.getIsAllColumnsVisible()
table.getIsSomeColumnsVisible()

// Reset
table.resetColumnVisibility()


// ============ GET VISIBLE/HIDDEN COLUMNS ============

// All columns
const allColumns = table.getAllColumns()

// Only hideable columns
const hideableColumns = allColumns.filter(col => col.getCanHide())

// Currently visible
const visibleColumns = table.getVisibleFlatColumns()

// Build visibility menu
function getColumnVisibilityMenu() {
  return table.getAllColumns()
    .filter(col => col.getCanHide())
    .map(col => ({
      id: col.id,
      label: typeof col.columnDef.header === 'string' 
        ? col.columnDef.header 
        : col.id,
      checked: col.getIsVisible(),
      toggle: () => col.toggleVisibility(),
    }))
}
```

---

## COLUMN RESIZING

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name', size: 200, minSize: 100, maxSize: 400 },
    { id: 'email', header: 'Email', accessorKey: 'email', size: 250 },
    { id: 'role', header: 'Role', accessorKey: 'role', size: 150, enableResizing: false },  // Cannot resize
  ],
  
  enableColumnResizing: true,
  columnResizeMode: 'onChange',  // 'onChange' | 'onEnd'
  
  onColumnSizingChange: (sizing) => {
    console.log('Column sizes:', sizing)
    // Save to localStorage, etc.
  },
})


// ============ COLUMN METHODS ============

const column = table.getColumn('name')

// Get size
column.getSize()     // Current size in px
column.getStart()    // Start position

// Check states
column.getCanResize()
column.getIsResizing()

// Reset size
column.resetSize()


// ============ RESIZE HANDLER ============

// Get resize handler for drag
const header = table.getLeafHeaders()[0]
const resizeHandler = header.getResizeHandler()

// Use in render:
// resizeHandle.onmousedown = resizeHandler
// resizeHandle.ontouchstart = resizeHandler


// ============ PROGRAMMATIC SIZING ============

// Set sizes
table.setColumnSizing({
  name: 300,
  email: 250,
})

// Get current sizing
const sizing = table.getColumnSizing()

// Reset all
table.resetColumnSizing()


// ============ TOTAL SIZE ============

table.getTotalSize()        // Total width
table.getLeftTotalSize()    // Left pinned width
table.getCenterTotalSize()  // Center width
table.getRightTotalSize()   // Right pinned width


// ============ RENDER WITH RESIZING ============

function renderHeader(header) {
  const th = document.createElement('th')
  th.style.width = `${header.getSize()}px`
  th.style.position = 'relative'
  
  // Header content
  const content = document.createElement('span')
  content.textContent = header.renderHeader()
  th.appendChild(content)
  
  // Resize handle
  if (header.column.getCanResize()) {
    const handle = document.createElement('div')
    handle.className = 'resize-handle'
    handle.style.cssText = `
      position: absolute;
      right: 0;
      top: 0;
      height: 100%;
      width: 5px;
      cursor: col-resize;
    `
    handle.onmousedown = header.getResizeHandler()
    handle.ontouchstart = header.getResizeHandler()
    
    if (header.column.getIsResizing()) {
      handle.classList.add('resizing')
    }
    
    th.appendChild(handle)
  }
  
  return th
}
```

---

## VIRTUALIZATION

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: largeDataset,  // 100,000+ rows
  columns: [...],
  
  enableVirtualization: true,
  estimatedRowHeight: 40,  // Estimated row height in px
  overscan: 5,             // Extra rows to render above/below viewport
})


// ============ GET VIRTUAL ROW MODEL ============

const virtualModel = table.getVirtualRowModel()

const {
  rows,           // All rows (for reference)
  virtualItems,   // Only visible virtual items
  totalSize,      // Total scrollable height
  scrollToIndex,  // Scroll to specific row
  scrollToOffset, // Scroll to specific offset
  measure,        // Re-measure after content changes
} = virtualModel


// ============ RENDER VIRTUAL TABLE ============

function renderVirtualTable(container) {
  const { virtualItems, totalSize } = table.getVirtualRowModel()
  const allRows = table.getRowModel().rows
  
  // Scrollable container
  const scrollContainer = document.createElement('div')
  scrollContainer.style.cssText = `
    height: 500px;
    overflow: auto;
  `
  
  // Table
  const tableEl = document.createElement('table')
  
  // Header
  const thead = document.createElement('thead')
  // ... render headers
  tableEl.appendChild(thead)
  
  // Virtual body
  const tbody = document.createElement('tbody')
  tbody.style.cssText = `
    height: ${totalSize}px;
    position: relative;
  `
  
  virtualItems.forEach(virtualRow => {
    const row = allRows[virtualRow.index]
    const tr = document.createElement('tr')
    tr.style.cssText = `
      position: absolute;
      top: ${virtualRow.start}px;
      left: 0;
      right: 0;
      height: ${virtualRow.size}px;
    `
    
    row.getVisibleCells().forEach(cell => {
      const td = document.createElement('td')
      td.textContent = cell.getValue()
      tr.appendChild(td)
    })
    
    tbody.appendChild(tr)
  })
  
  tableEl.appendChild(tbody)
  scrollContainer.appendChild(tableEl)
  container.appendChild(scrollContainer)
}


// ============ SCROLL TO ROW ============

// Scroll to specific index
virtualModel.scrollToIndex(500, { align: 'start' })
virtualModel.scrollToIndex(500, { align: 'center' })
virtualModel.scrollToIndex(500, { align: 'end' })

// Scroll to offset
virtualModel.scrollToOffset(5000)


// ============ DYNAMIC ROW HEIGHTS ============

const table = createTable({
  enableVirtualization: true,
  estimatedRowHeight: 50,  // Average estimate
  
  // After render, measure actual heights
  onRowRender: (row, element) => {
    // Virtualizer will cache actual height
  },
})

// Force re-measure after content changes
virtualModel.measure()
```

---

## EXPORT

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
    { id: 'role', header: 'Role', accessorKey: 'role' },
    { id: 'createdAt', header: 'Created', accessorKey: 'createdAt' },
  ],
})


// ============ EXPORT TO CSV ============

// Get CSV string
const csv = table.exportToCSV()
console.log(csv)
// "Name,Email,Role,Created\nJohn,john@example.com,Admin,2025-01-01\n..."

// With options
const csvFiltered = table.exportToCSV({
  columns: ['name', 'email'],  // Only these columns
  rows: 'filtered',            // 'all' | 'filtered' | 'selected' | 'page'
  includeHeaders: true,
  delimiter: ',',
  transform: (value, columnId) => {
    if (columnId === 'createdAt') {
      return new Date(value).toLocaleDateString()
    }
    return value
  },
})

// Download as file
table.downloadCSV('users.csv')
table.downloadCSV('users.csv', { rows: 'selected' })


// ============ EXPORT TO JSON ============

// Get JSON string
const json = table.exportToJSON()
console.log(json)
// '[{"name":"John","email":"john@example.com",...},...]'

// With options
const jsonFiltered = table.exportToJSON({
  columns: ['name', 'email'],
  rows: 'filtered',
})

// Download as file
table.downloadJSON('users.json')


// ============ EXPORT OPTIONS ============

interface ExportOptions {
  // Which columns to include
  columns?: string[]
  
  // Include header row (CSV only)
  includeHeaders?: boolean
  
  // CSV delimiter
  delimiter?: string
  
  // Which rows to export
  rows?: 'all' | 'filtered' | 'selected' | 'page'
  
  // Transform values before export
  transform?: (value: any, columnId: string) => any
}
```

---

## REACT INTEGRATION

```tsx
import {
  TableProvider,
  useTable,
  useTableState,
  DataTable,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TablePagination,
  TableSearch,
  TableColumnVisibility,
} from '@oxog/tablekit/react'


// ============ useTable HOOK ============

function CustomTable() {
  const [data, setData] = useState<User[]>(users)
  
  const {
    // State
    state,
    
    // Row models
    rows,
    headerGroups,
    footerGroups,
    
    // Sorting
    sorting,
    setSorting,
    
    // Filtering
    columnFilters,
    setColumnFilters,
    globalFilter,
    setGlobalFilter,
    
    // Pagination
    pagination,
    setPagination,
    pageCount,
    canPreviousPage,
    canNextPage,
    previousPage,
    nextPage,
    firstPage,
    lastPage,
    
    // Selection
    rowSelection,
    setRowSelection,
    selectedRows,
    toggleAllRowsSelected,
    
    // Column visibility
    columnVisibility,
    setColumnVisibility,
    
    // Props getters
    getTableProps,
    getTableHeadProps,
    getTableBodyProps,
    getHeaderGroupProps,
    getHeaderProps,
    getRowProps,
    getCellProps,
    
    // Export
    exportToCSV,
    downloadCSV,
  } = useTable({
    data,
    columns: [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            onChange={table.toggleAllRowsSelected}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={() => row.toggleSelected()}
          />
        ),
        size: 40,
      },
      {
        id: 'name',
        header: 'Name',
        accessorKey: 'name',
        enableSorting: true,
      },
      {
        id: 'email',
        header: 'Email',
        accessorKey: 'email',
        enableSorting: true,
      },
      {
        id: 'role',
        header: 'Role',
        accessorKey: 'role',
        cell: ({ getValue }) => (
          <span className={`badge badge-${getValue()}`}>
            {getValue()}
          </span>
        ),
      },
    ],
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableRowSelection: true,
  })
  
  return (
    <div className="table-container">
      {/* Toolbar */}
      <div className="toolbar">
        <input
          type="text"
          placeholder="Search..."
          value={globalFilter}
          onChange={e => setGlobalFilter(e.target.value)}
        />
        
        <button onClick={() => downloadCSV('users.csv')}>
          Export CSV
        </button>
      </div>
      
      {/* Table */}
      <table {...getTableProps()}>
        <thead {...getTableHeadProps()}>
          {headerGroups.map(headerGroup => (
            <tr key={headerGroup.id} {...getHeaderGroupProps(headerGroup)}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  {...getHeaderProps(header)}
                  onClick={header.column.getToggleSortingHandler()}
                  style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
                >
                  {header.isPlaceholder ? null : header.renderHeader()}
                  
                  {header.column.getIsSorted() === 'asc' && ' 🔼'}
                  {header.column.getIsSorted() === 'desc' && ' 🔽'}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        
        <tbody {...getTableBodyProps()}>
          {rows.map(row => (
            <tr
              key={row.id}
              {...getRowProps(row)}
              className={row.getIsSelected() ? 'selected' : ''}
            >
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} {...getCellProps(cell)}>
                  {cell.renderCell()}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* Pagination */}
      <div className="pagination">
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
          onChange={e => setPagination(prev => ({ ...prev, pageSize: Number(e.target.value) }))}
        >
          {[10, 25, 50, 100].map(size => (
            <option key={size} value={size}>
              Show {size}
            </option>
          ))}
        </select>
      </div>
      
      {/* Selection info */}
      <div className="selection-info">
        {selectedRows.length} of {rows.length} row(s) selected
      </div>
    </div>
  )
}
```

---

## REACT COMPONENTS

```tsx
// ============ DataTable COMPONENT ============

// Basic usage
<DataTable
  data={users}
  columns={columns}
/>

// With all features
<DataTable
  data={users}
  columns={columns}
  
  // Sorting
  enableSorting
  enableMultiSort
  defaultSorting={[{ id: 'name', desc: false }]}
  
  // Filtering
  enableFiltering
  enableGlobalFilter
  
  // Pagination
  enablePagination
  defaultPageSize={10}
  pageSizeOptions={[10, 25, 50, 100]}
  
  // Selection
  enableRowSelection
  enableMultiRowSelection
  onSelectionChange={(rows) => console.log(rows)}
  
  // Callbacks
  onRowClick={(row) => console.log('Clicked:', row.original)}
  
  // Styling
  className="my-table"
  striped
  hoverable
  bordered
/>


// ============ Composable Table ============

<Table data={data} columns={columns}>
  {/* Toolbar */}
  <TableToolbar>
    <TableSearch placeholder="Search users..." />
    <TableColumnVisibility />
    <TableExportButton format="csv" filename="users.csv" />
  </TableToolbar>
  
  {/* Table content */}
  <TableContent>
    <TableHeader />
    <TableBody />
  </TableContent>
  
  {/* Footer */}
  <TableFooter>
    <TablePagination />
    <TableSelectionInfo />
  </TableFooter>
</Table>


// ============ Individual Components ============

// Search input
<TableSearch
  value={globalFilter}
  onChange={setGlobalFilter}
  placeholder="Search..."
  debounce={300}
/>

// Column visibility dropdown
<TableColumnVisibility
  columns={columns}
  visibility={columnVisibility}
  onChange={setColumnVisibility}
/>

// Pagination controls
<TablePagination
  pageIndex={pagination.pageIndex}
  pageSize={pagination.pageSize}
  pageCount={pageCount}
  canPreviousPage={canPreviousPage}
  canNextPage={canNextPage}
  onPageChange={setPageIndex}
  onPageSizeChange={setPageSize}
  pageSizeOptions={[10, 25, 50]}
/>


// ============ Virtual Table ============

<VirtualTable
  data={largeDataset}
  columns={columns}
  height={500}
  estimatedRowHeight={40}
  overscan={5}
/>
```

---

## KEYBOARD NAVIGATION

```typescript
// Built-in keyboard support

/*
TABLE NAVIGATION:
- Tab: Move to next focusable element
- Shift+Tab: Move to previous focusable element
- Arrow Up/Down: Move between rows
- Arrow Left/Right: Move between cells (when grid role)
- Home: First cell in row
- End: Last cell in row
- Ctrl+Home: First cell in table
- Ctrl+End: Last cell in table
- Page Up/Down: Navigate pages (if pagination)

SELECTION:
- Space: Toggle row selection
- Shift+Space: Range select
- Ctrl+A: Select all rows
- Escape: Clear selection

SORTING:
- Enter/Space on header: Toggle sort
- Shift+Enter on header: Multi-sort

EXPANSION:
- Enter/Space on expandable row: Toggle expansion
- Arrow Right on collapsed: Expand
- Arrow Left on expanded: Collapse
*/


// ============ CUSTOM KEY HANDLERS ============

const table = createTable({
  onKeyDown: (event, table) => {
    // Custom handling
    if (event.key === 'Delete') {
      const selectedRows = table.getSelectedRowModel().rows
      // Delete selected rows
    }
  },
})
```

---

## TECHNICAL REQUIREMENTS

| Requirement | Value |
|-------------|-------|
| Runtime | Browser |
| Module | ESM + CJS |
| TypeScript | Strict mode |
| Dependencies | ZERO |
| Test Coverage | 100% |
| Bundle Size | < 5KB core |

---

## PROJECT STRUCTURE

```
tablekit/
├── src/
│   ├── index.ts                    # Main exports
│   ├── types.ts                    # Type definitions
│   │
│   ├── core/
│   │   ├── table.ts                # Main Table class
│   │   ├── state.ts                # State management
│   │   ├── column.ts               # Column logic
│   │   ├── row.ts                  # Row logic
│   │   ├── cell.ts                 # Cell logic
│   │   └── header.ts               # Header logic
│   │
│   ├── features/
│   │   ├── sorting.ts              # Sorting feature
│   │   ├── filtering.ts            # Filtering feature
│   │   ├── pagination.ts           # Pagination feature
│   │   ├── selection.ts            # Row selection
│   │   ├── expansion.ts            # Row expansion
│   │   ├── visibility.ts           # Column visibility
│   │   ├── ordering.ts             # Column ordering
│   │   ├── sizing.ts               # Column sizing
│   │   ├── pinning.ts              # Column pinning
│   │   └── virtualization.ts       # Virtualization
│   │
│   ├── utils/
│   │   ├── accessor.ts             # Data accessors
│   │   ├── sort-fns.ts             # Built-in sort functions
│   │   ├── filter-fns.ts           # Built-in filter functions
│   │   ├── export.ts               # CSV/JSON export
│   │   ├── keyboard.ts             # Keyboard handling
│   │   └── events.ts               # Event emitter
│   │
│   ├── props/
│   │   ├── table.ts                # Table props
│   │   ├── header.ts               # Header props
│   │   ├── row.ts                  # Row props
│   │   └── cell.ts                 # Cell props
│   │
│   └── adapters/
│       └── react/
│           ├── index.ts
│           ├── context.ts
│           ├── hooks/
│           │   ├── useTable.ts
│           │   └── useTableState.ts
│           └── components/
│               ├── DataTable.tsx
│               ├── Table.tsx
│               ├── TableHeader.tsx
│               ├── TableBody.tsx
│               ├── TableRow.tsx
│               ├── TableCell.tsx
│               ├── TablePagination.tsx
│               ├── TableSearch.tsx
│               ├── TableColumnVisibility.tsx
│               └── VirtualTable.tsx
│
├── tests/
│   ├── unit/
│   │   ├── core/
│   │   ├── features/
│   │   └── utils/
│   ├── integration/
│   │   ├── table.test.ts
│   │   ├── sorting.test.ts
│   │   ├── filtering.test.ts
│   │   ├── pagination.test.ts
│   │   ├── selection.test.ts
│   │   ├── virtualization.test.ts
│   │   └── react.test.tsx
│   └── fixtures/
│
├── examples/
│   ├── basic/
│   ├── sorting/
│   ├── filtering/
│   ├── pagination/
│   ├── selection/
│   ├── virtualization/
│   └── react/
│
├── website/
│   └── [See WEBSITE section]
│
├── .github/
│   └── workflows/
│       └── deploy-website.yml
│
├── SPECIFICATION.md
├── IMPLEMENTATION.md
├── TASKS.md
├── README.md
├── CHANGELOG.md
├── LICENSE
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── vitest.config.ts
```

---

## DOCUMENTATION WEBSITE

Build a modern documentation site using React + Vite.

### Technology Stack (MANDATORY)

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18+ | UI framework |
| **Vite** | 5+ | Build tool |
| **TypeScript** | 5+ | Type safety |
| **Tailwind CSS** | 3+ | Styling (npm, NOT CDN) |
| **shadcn/ui** | Latest | UI components |
| **React Router** | 6+ | Routing |
| **Lucide React** | Latest | Icons |
| **Framer Motion** | Latest | Animations |
| **Prism.js** | Latest | Syntax highlighting |

### Fonts (MANDATORY)

- **JetBrains Mono** - ALL code
- **Inter** - Body text

### Required Pages

1. **Home** (`/`)
   - Hero with interactive table demo
   - Feature highlights
   - Install command
   - Quick examples

2. **Getting Started** (`/docs/getting-started`)
   - Installation
   - Quick start
   - Basic concepts

3. **Column Definition** (`/docs/columns`)
   - Accessors
   - Rendering
   - Options

4. **Sorting** (`/docs/sorting`)
   - Single/multi sort
   - Custom functions
   - Server-side

5. **Filtering** (`/docs/filtering`)
   - Column filters
   - Global filter
   - Custom functions

6. **Pagination** (`/docs/pagination`)
   - Client-side
   - Server-side
   - Page sizes

7. **Selection** (`/docs/selection`)
   - Single/multi
   - Conditional
   - Row actions

8. **Column Features** (`/docs/column-features`)
   - Visibility
   - Resizing
   - Ordering
   - Pinning

9. **Virtualization** (`/docs/virtualization`)
   - Large datasets
   - Configuration

10. **Export** (`/docs/export`)
    - CSV
    - JSON

11. **API Reference** (`/docs/api/*`)
    - createTable
    - Table instance
    - Column/Row/Cell

12. **React Guide** (`/docs/react/*`)
    - Hooks
    - Components

13. **Examples** (`/examples`)
    - Basic table
    - Full-featured table
    - Server-side
    - Virtual table

### Design Theme

- Indigo/purple accent (#6366f1) - Data/table theme
- Dark mode default
- Light mode support

### GitHub Actions

```yaml
# .github/workflows/deploy-website.yml
name: Deploy Website

on:
  push:
    branches: [main]
    paths:
      - 'website/**'
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: website/package-lock.json
      - run: cd website && npm ci
      - run: cd website && npm run build
      - run: echo "tablekit.oxog.dev" > website/dist/CNAME
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: website/dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

---

## README.md

````markdown
# TableKit

<div align="center">
  <img src="website/public/logo.svg" alt="TableKit" width="120" />
  <h3>Headless data table with sorting, filtering, and pagination</h3>
  <p>
    <a href="https://tablekit.oxog.dev">Documentation</a> •
    <a href="https://tablekit.oxog.dev/docs/getting-started">Getting Started</a> •
    <a href="https://tablekit.oxog.dev/examples">Examples</a>
  </p>
</div>

<div align="center">

[![npm version](https://img.shields.io/npm/v/@oxog/tablekit.svg)](https://www.npmjs.com/package/@oxog/tablekit)
[![bundle size](https://img.shields.io/bundlephobia/minzip/@oxog/tablekit)](https://bundlephobia.com/package/@oxog/tablekit)
[![license](https://img.shields.io/npm/l/@oxog/tablekit.svg)](LICENSE)

</div>

---

## Features

- 📊 **Data Display** - Flexible column definitions
- ⬆️ **Sorting** - Single and multi-column
- 🔍 **Filtering** - Column and global filters
- 📄 **Pagination** - Client and server-side
- ☑️ **Selection** - Single and multi-row
- 👁️ **Visibility** - Toggle columns
- ↔️ **Resizing** - Drag to resize
- 📌 **Pinning** - Pin columns
- 🚀 **Virtualization** - 100K+ rows
- 📤 **Export** - CSV and JSON
- ⌨️ **Keyboard** - Full navigation
- ♿ **Accessible** - WAI-ARIA compliant
- 🎨 **Headless** - Full customization
- ⚛️ **React** - Hooks & components
- 📦 **Zero Dependencies**
- ⚡ **< 5KB** - Tiny bundle

## Installation

```bash
npm install @oxog/tablekit
```

## Quick Start

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
  ],
  enableSorting: true,
  enablePagination: true,
})

table.mount(document.getElementById('table'))
```

## React

```tsx
import { useTable, DataTable } from '@oxog/tablekit/react'

// Hook
const { rows, headerGroups, ... } = useTable({ data, columns })

// Component
<DataTable data={users} columns={columns} />
```

## Documentation

Visit [tablekit.oxog.dev](https://tablekit.oxog.dev) for full documentation.

## License

MIT © [Ersin KOÇ](https://github.com/ersinkoc)
````

---

## IMPLEMENTATION CHECKLIST

### Before Implementation
- [ ] Create SPECIFICATION.md
- [ ] Create IMPLEMENTATION.md
- [ ] Create TASKS.md

### Core
- [ ] Table class
- [ ] State management
- [ ] Column logic
- [ ] Row logic
- [ ] Cell logic
- [ ] Header logic

### Features
- [ ] Sorting
- [ ] Filtering (column + global)
- [ ] Pagination
- [ ] Row selection
- [ ] Row expansion
- [ ] Column visibility
- [ ] Column ordering
- [ ] Column sizing
- [ ] Column pinning
- [ ] Virtualization

### Utils
- [ ] Data accessors
- [ ] Sort functions
- [ ] Filter functions
- [ ] Export (CSV/JSON)
- [ ] Keyboard handling

### React Adapter
- [ ] useTable hook
- [ ] DataTable component
- [ ] Composable components

### Testing
- [ ] 100% coverage
- [ ] All tests passing

### Website
- [ ] React + Vite setup
- [ ] All pages
- [ ] Interactive examples
- [ ] GitHub Actions

---

## BEGIN IMPLEMENTATION

Start by creating SPECIFICATION.md with the complete package specification. Then proceed with IMPLEMENTATION.md and TASKS.md before writing any actual code.

Remember: This package will be published to NPM. It must be production-ready, zero-dependency, fully tested, and professionally documented.

**Date: 2025-12-30**
**Author: Ersin KOÇ**
**Repository: github.com/ersinkoc/tablekit**
**Website: tablekit.oxog.dev**
