import CodeBlock from '../../components/code/CodeBlock'

const createTableConfig = `interface TableConfig<T extends RowData> {
  data: T[]
  columns: ColumnDef<T>[]
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  enableRowSelection?: boolean
  enableColumnVisibility?: boolean
  enableColumnOrdering?: boolean
  enableColumnResizing?: boolean
  enableColumnPinning?: boolean
  enableVirtualization?: boolean
  manualPagination?: boolean
  pageCount?: number
  initialState?: Partial<TableState>
}`

const columnDef = `interface ColumnDef<T extends RowData> {
  id: string
  header?: string | ((column: Column<T>) => React.ReactNode)
  accessorKey?: keyof T | string
  accessorFn?: (row: T) => any
  cell?: (cell: CellContext<T>) => React.ReactNode
  enableSorting?: boolean
  enableFiltering?: boolean
  enableHiding?: boolean
  enablePinning?: boolean
  size?: number
  minSize?: number
  maxSize?: number
  meta?: Record<string, any>
}`

const methods = `interface Table<T extends RowData> {
  // State accessors
  getState(): TableState
  getSorting(): SortingState
  getPagination(): PaginationState
  getFiltering(): FilteringState
  getRowSelection(): RowSelectionState
  getColumnVisibility(): ColumnVisibilityState
  getColumnOrder(): ColumnOrderState
  getColumnPinning(): ColumnPinningState

  // State updaters
  setSorting(updater: SortingState | ((prev: SortingState) => SortingState)): void
  setPagination(updater: PaginationState | ((prev: PaginationState) => PaginationState)): void
  setFiltering(updater: FilteringState | ((prev: FilteringState) => FilteringState)): void
  setRowSelection(updater: RowSelectionState | ((prev: RowSelectionState) => RowSelectionState)): void
  setColumnVisibility(updater: ColumnVisibilityState | ((prev: ColumnVisibilityState) => ColumnVisibilityState)): void
  setColumnOrder(updater: ColumnOrderState | ((prev: ColumnOrderState) => ColumnOrderState)): void
  setColumnPinning(updater: ColumnPinningState | ((prev: ColumnPinningState) => ColumnPinningState)): void

  // Data accessors
  getRowModel(): RowModel<T>
  getFilteredRowModel(): RowModel<T>
  getSortedRowModel(): RowModel<T>
  getPaginationRowModel(): RowModel<T>

  // Utility methods
  resetSorting(): void
  resetPagination(): void
  resetFiltering(): void
  resetRowSelection(): void
  toggleAllPageRowsSelected(): void
  toggleAllRowsSelected(): void
}`

export default function APIReference() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>API Reference</h1>

      <h2>createTable</h2>
      <p>
        The <code>createTable</code> function is the main entry point for creating a TableKit table instance.
      </p>

      <h3>Parameters</h3>
      <CodeBlock code={createTableConfig} language="typescript" filename="TableConfig.ts" />

      <h2>ColumnDef</h2>
      <p>
        Column definitions define the structure and behavior of your table columns.
      </p>

      <h3>Properties</h3>
      <CodeBlock code={columnDef} language="typescript" filename="ColumnDef.ts" />

      <h2>Table Methods</h2>
      <p>
        The Table instance provides methods for accessing and updating state, as well as derived data.
      </p>

      <h3>Methods</h3>
      <CodeBlock code={methods} language="typescript" filename="Table.ts" />

      <h2>React Components</h2>

      <h3>DataTable</h3>
      <p>A fully-featured table component with built-in UI.</p>

      <h4>Props</h4>
      <pre className="rounded-lg bg-muted p-4 text-sm">
        <code>{`interface DataTableProps<T extends RowData> {
  data: T[]
  columns: ColumnDef<T>[]
  enableSorting?: boolean
  enableFiltering?: boolean
  enablePagination?: boolean
  enableRowSelection?: boolean
  enableColumnVisibility?: boolean
  enableColumnOrdering?: boolean
  enableColumnResizing?: boolean
  enableColumnPinning?: boolean
  enableVirtualization?: boolean
  manualPagination?: boolean
  pageCount?: number
  initialState?: Partial<TableState>
  onRowClick?: (row: Row<T>) => void
  onSelectionChange?: (selection: RowSelectionState) => void
  className?: string
}`}</code>
      </pre>

      <h3>useTable Hook</h3>
      <p>A hook for creating a table instance in React components.</p>

      <h4>Parameters</h4>
      <pre className="rounded-lg bg-muted p-4 text-sm">
        <code>{`function useTable<T extends RowData>(
  config: TableConfig<T>
): Table<T> & {
  getTableProps(): TableHTMLProps
  getTableBodyProps(): TBodyHTMLProps
  headerGroups: HeaderGroup<T>[]
  rows: Row<T>[]
  getHeaderProps(column: Column<T>): ThHTMLProps
  getCellProps(cell: Cell<T>): TdHTMLProps
  getRowProps(row: Row<T>): TrHTMLProps
  getHeaderGroupProps(headerGroup: HeaderGroup<T>): TrHTMLProps
}`}</code>
      </pre>

      <h2>Types</h2>

      <h3>RowData</h3>
      <p>Base type for all data rows.</p>
      <pre className="rounded-lg bg-muted p-4 text-sm">
        <code>{`interface RowData {
  id: string | number
}`}</code>
      </pre>

      <h3>TableState</h3>
      <p>Complete state of the table.</p>
      <pre className="rounded-lg bg-muted p-4 text-sm">
        <code>{`interface TableState {
  sorting: SortingState
  pagination: PaginationState
  filtering: FilteringState
  rowSelection: RowSelectionState
  columnVisibility: ColumnVisibilityState
  columnOrder: ColumnOrderState
  columnPinning: ColumnPinningState
}`}</code>
      </pre>
    </article>
  )
}
