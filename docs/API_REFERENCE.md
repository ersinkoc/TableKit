# API Reference

## Core API

### createTable

```typescript
function createTable<T extends RowData>(config: TableConfig<T>): Table<T>
```

Creates a new table instance with the provided configuration.

**Parameters:**
- `config` - Table configuration object

**Returns:**
- A `Table` instance

### Table

The main Table class that manages data, columns, and state.

#### Methods

##### getRowModel()

```typescript
function getRowModel(): RowModel<T>
```

Returns the current row model with processed rows.

##### getHeaderGroups()

```typescript
function getHeaderGroups(): HeaderGroup<T>[]
```

Returns header groups for rendering table headers.

##### State Management

```typescript
// Get state
getState(): TableState<T>
getSorting(): SortingStateArray
getPagination(): PaginationState
getColumnVisibility(): ColumnVisibilityState

// Set state
setSorting(updater: SortingStateArray | ((prev: SortingStateArray) => SortingStateArray)): void
setPagination(updater: PaginationState | ((prev: PaginationState) => PaginationState)): void
setColumnVisibility(updater: ColumnVisibilityState | ((prev: ColumnVisibilityState) => ColumnVisibilityState)): void
```

#### Props Getters

```typescript
getTableProps(): TableProps
getHeaderGroupProps(headerGroup: HeaderGroup<T>): HeaderGroupProps
getHeaderProps(header: Header<T>): HeaderProps
getRowProps(row: Row<T>): RowProps
getCellProps(cell: Cell<T>): CellProps
```

## Column Definition

```typescript
interface ColumnDef<T extends RowData> {
  id: string
  header: string | ((context: HeaderContext<T>) => string | HTMLElement)
  accessorKey?: DeepKeys<T>
  accessorFn?: AccessorFn<T>
  cell?: (context: CellContext<T>) => string | HTMLElement
  
  // Features
  enableSorting?: boolean
  enableFiltering?: boolean
  enableResizing?: boolean
  enablePinning?: boolean
  enableHiding?: boolean
  
  // Sizing
  size?: number
  minSize?: number
  maxSize?: number
}
```

## React API

### useTable Hook

```typescript
function useTable<T extends RowData>(config?: TableConfig<T>): TableAPI<T>
```

### DataTable Component

```tsx
<DataTable
  data={T[]}
  columns={ColumnDef<T>[]}
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  enableRowSelection?: boolean
  enableMultiRowSelection?: boolean
  enableColumnVisibility?: boolean
  enableColumnResizing?: boolean
  enableVirtualization?: boolean
  onRowClick?: (row: Row<T>) => void
  onSelectionChange?: (selection: RowSelectionState) => void
/>
```

### VirtualTable Component

```tsx
<VirtualTable
  data={T[]}
  columns={ColumnDef<T>[]}
  height={number}
  estimatedRowHeight={number}
  overscan={number}
/>
```

## Feature APIs

### Sorting

```typescript
// Enable sorting
enableSorting: true

// Custom sort function
sortingFn: (rowA: Row<T>, rowB: Row<T>, columnId: string) => number
```

### Filtering

```typescript
// Enable filtering
enableFiltering: true

// Custom filter function
filterFn: (row: Row<T>, columnId: string, value: any, filterValue: any) => boolean
```

### Pagination

```typescript
// Enable pagination
enablePagination: true

// Server-side pagination
manualPagination: true
pageCount: number

// Custom page size
defaultPageSize: number
```

## Types

### RowData

```typescript
type RowData = Record<string, any>
```

### SortingState

```typescript
interface SortingState {
  id: string
  desc: boolean
}
```

### PaginationState

```typescript
interface PaginationState {
  pageIndex: number
  pageSize: number
}
```

### RowSelectionState

```typescript
type RowSelectionState = Record<string, boolean>
```

For more detailed information, visit our [full documentation](https://tablekit.oxog.dev).
