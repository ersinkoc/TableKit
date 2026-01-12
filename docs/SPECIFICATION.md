# TableKit - Package Specification

## Package Identity

- **NPM Package**: `@oxog/tablekit`
- **GitHub Repository**: `https://github.com/ersinkoc/tablekit`
- **Documentation Site**: `https://tablekit.oxog.dev`
- **License**: MIT
- **Author**: Ersin KOÇ
- **Created**: 2025-12-30

## Package Description

Zero-dependency headless data table with sorting, filtering, pagination, and virtualization.

TableKit is a lightweight, framework-agnostic library for building powerful data tables in web applications. Features flexible column definitions with custom accessors and renderers, single and multi-column sorting with custom sort functions, column filtering with built-in filter types, global search across all columns, client and server-side pagination, single and multi-row selection with conditional selection, column visibility toggle, column resizing with drag handles, column reordering via drag and drop, row expansion for nested content, virtualization for large datasets with 100K+ rows, export to CSV and JSON formats, full keyboard navigation, complete WAI-ARIA accessibility, headless architecture with props getters for unlimited customization, and comprehensive React integration with useTable hook and DataTable, Table components—all under 5KB with zero runtime dependencies.

## Technical Requirements

| Requirement | Value |
|-------------|-------|
| Runtime | Browser |
| Module | ESM + CJS |
| TypeScript | Strict mode |
| Dependencies | ZERO |
| Test Coverage | 100% |
| Bundle Size | < 5KB core |

## Core Principles

### 1. Zero Dependencies
- NO runtime dependencies allowed
- Implement everything from scratch
- Pure TypeScript/JavaScript implementation

### 2. Headless Architecture
- No pre-built UI components
- Props getters pattern for unlimited customization
- Framework-agnostic design

### 3. Type Safety
- 100% TypeScript with strict mode
- Full type inference support
- Generic type parameters for all data operations

### 4. Performance
- Virtualization for 100K+ rows
- Efficient re-rendering
- Minimal memory footprint

### 5. Accessibility
- WAI-ARIA compliant
- Full keyboard navigation
- Screen reader support

## Package Structure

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
└── website/
    ├── src/
    │   ├── pages/
    │   ├── components/
    │   └── styles/
    └── public/
```

## Core Types

### RowData
```typescript
type RowData = Record<string, any>
```

### Column Definition
```typescript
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
```

### Sorting Types

```typescript
type BuiltInSortingFn =
  | 'alphanumeric'
  | 'alphanumericCaseSensitive'
  | 'text'
  | 'textCaseSensitive'
  | 'datetime'
  | 'basic'

interface SortingState {
  id: string
  desc: boolean
}[]

type SortingFn<T> = (
  rowA: Row<T>,
  rowB: Row<T>,
  columnId: string
) => number
```

### Filtering Types

```typescript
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
```

### Pagination Types

```typescript
interface PaginationState {
  pageIndex: number
  pageSize: number
}
```

### Selection Types

```typescript
type RowSelectionState = Record<string, boolean>
```

### Expansion Types

```typescript
type ExpandedState = Record<string, boolean> | true
```

### Column Visibility Types

```typescript
type ColumnVisibilityState = Record<string, boolean>
```

### Column Order Types

```typescript
type ColumnOrderState = string[]
```

### Column Sizing Types

```typescript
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
```

### Column Pinning Types

```typescript
interface ColumnPinningState {
  left?: string[]
  right?: string[]
}
```

### Virtualization Types

```typescript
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
```

### Table Config

```typescript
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
```

### Table State

```typescript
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
```

### Row Interface

```typescript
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
```

### Cell Interface

```typescript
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
```

### Column Interface

```typescript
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
```

### Header Interface

```typescript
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
```

### Table Interface

```typescript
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
```

## Factory Function

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable<T>(config: TableConfig<T>): Table<T>
```

## Feature Specifications

### Sorting
- Single and multi-column sorting
- Built-in sort functions: alphanumeric, text, datetime, basic
- Custom sort function support
- Sort direction toggle (asc/desc/none)
- Sort priority for multi-column sorting
- Server-side sorting support

### Filtering
- Column-level filtering
- Global filtering
- Built-in filter functions: includesString, equals, inNumberRange, etc.
- Custom filter function support
- Filter state persistence
- Server-side filtering support

### Pagination
- Client-side pagination
- Server-side pagination support
- Configurable page sizes
- Page navigation methods
- Page count calculation
- Auto-reset on data change

### Row Selection
- Single and multi-row selection
- Conditional selection
- Shift-click range selection
- Select all functionality
- Selection state management
- Keyboard shortcuts

### Row Expansion
- Expandable rows
- Nested sub-rows
- Custom expansion logic
- State management
- Keyboard navigation

### Column Visibility
- Toggle column visibility
- Persist visibility state
- Initial visibility settings
- Hide/show all functionality

### Column Ordering
- Drag and drop reordering
- Programmatic reordering
- Persist order state
- Initial column order

### Column Sizing
- Resizable columns
- Min/max width constraints
- Size persistence
- Programmatic resize
- Resize handles

### Column Pinning
- Pin columns to left/right
- Multiple pinned columns
- Unpin functionality
- Pin state management

### Virtualization
- Virtual scrolling for large datasets
- Configurable row height
- Overscan settings
- Scroll to index/offset
- Dynamic height support

### Export
- Export to CSV
- Export to JSON
- Custom delimiters
- Transform functions
- Download functionality

### Keyboard Navigation
- Arrow key navigation
- Tab navigation
- Selection shortcuts
- Sort toggling
- Expansion controls

### Accessibility
- WAI-ARIA roles
- Screen reader support
- Keyboard navigation
- Focus management
- Live regions

### React Integration
- useTable hook
- useTableState hook
- DataTable component
- Composable table components
- Context provider
- TypeScript support

## Props Getters Pattern

The library uses the props getters pattern for maximum flexibility:

```typescript
interface TableProps {
  ref: (el: HTMLElement | null) => void
  role: 'table' | 'grid'
  'aria-label'?: string
  'aria-describedby'?: string
  'aria-rowcount': number
  'aria-colcount': number
  'data-tablekit': ''
}
```

All props getters return objects with:
- Ref callbacks
- ARIA attributes
- Event handlers
- Data attributes
- Styling information

## Bundle Size Targets

- Core package: < 5KB minified + gzipped
- React adapter: < 2KB additional
- Tree-shakeable exports
- ESM and CJS builds

## Testing Requirements

- 100% code coverage
- All branches tested
- Unit tests for all utilities
- Integration tests for features
- React component tests
- Performance benchmarks

## Performance Targets

- Initial render: < 100ms for 1K rows
- Sort/filter: < 50ms for 10K rows
- Virtual scroll: 60fps for 100K rows
- Memory: < 10MB for 10K rows

## Browser Support

- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+)
- ES2020 support required
- No polyfills included

## API Stability

- Semantic versioning
- Backward compatibility
- Deprecation warnings
- Migration guides

## Documentation

- Comprehensive API reference
- Interactive examples
- Getting started guide
- Feature-specific guides
- Type definitions
- JSDoc comments
