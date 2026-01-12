# TableKit - Implementation Architecture

## Architecture Overview

TableKit follows a modular, feature-based architecture with clear separation of concerns. The design prioritizes performance, type safety, and extensibility.

## Core Design Principles

### 1. Modular Architecture
Each feature is implemented as a separate module that can be independently tested and optimized:

```
src/
├── core/           # Core table logic
├── features/       # Feature modules
├── utils/          # Utility functions
├── props/          # Props getters
└── adapters/       # Framework adapters
```

### 2. Immutable State Management
All state updates use immutable patterns:
- New state objects created for each update
- Previous state references preserved
- Change detection through shallow equality
- Optimized re-rendering

### 3. Lazy Evaluation
Row models use lazy evaluation:
- Data transformation only when accessed
- Caching of computed models
- Dependency-based invalidation
- Minimal recalculation

### 4. Props Getters Pattern
Follows the Headless UI pattern:
- No pre-built components
- Props getters for flexibility
- Framework-agnostic
- Maximum customization

## Core Components

### Table Class
Central orchestrator that:
- Manages state
- Coordinates features
- Provides API
- Handles rendering

### Column, Row, Cell, Header Classes
Domain objects that:
- Encapsulate business logic
- Provide typed APIs
- Manage relationships
- Enable customization

### Feature Modules
Independent implementations:
- Sorting logic
- Filtering logic
- Pagination logic
- Selection logic
- etc.

## State Management

### State Shape
```typescript
interface TableState<T> {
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

### State Update Pattern
```typescript
// Immutable update
setState(updater: State | ((prev: State) => State))

// Example
table.setSorting(prev => [...prev, { id: 'name', desc: false }])
```

### Subscriptions
```typescript
// Subscribe to changes
const unsubscribe = table.subscribe(state => {
  console.log('State changed:', state)
})

// Later
unsubscribe()
```

## Row Model Pipeline

Data flows through a series of transformations:

```
Raw Data
  ↓
Core Row Model (create rows)
  ↓
Pre-Filtered Model (expand sub-rows)
  ↓
Filtered Model (apply filters)
  ↓
Pre-Sorted Model (sort dependencies)
  ↓
Sorted Model (apply sorting)
  ↓
Pre-Pagination Model (group rows)
  ↓
Paginated Model (slice rows)
  ↓
Pre-Expansion Model (expand rows)
  ↓
Expanded Model (add sub-rows)
  ↓
Selected Model (filter selection)
  ↓
Final Model (render)
```

Each transformation:
- Is lazy-evaluated
- Is cached
- Invalidates downstream models
- Only recomputes when needed

## Feature Implementation

### Sorting
```typescript
// Built-in sort functions
const sortingFns = {
  alphanumeric: (a, b, columnId) => {
    const aVal = a.getValue(columnId)
    const bVal = b.getValue(columnId)
    return aVal.localeCompare(bVal, undefined, { numeric: true })
  },
  // ... more functions
}

// Usage
columnDef: {
  sortingFn: 'alphanumeric'
}

// Custom
columnDef: {
  sortingFn: (rowA, rowB, columnId) => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)
    return a - b
  }
}
```

### Filtering
```typescript
// Filter pipeline
const filteredRows = rows.filter(row => {
  // Column filters
  for (const filter of columnFilters) {
    if (!applyColumnFilter(row, filter)) {
      return false
    }
  }

  // Global filter
  if (globalFilter) {
    if (!applyGlobalFilter(row, globalFilter)) {
      return false
    }
  }

  return true
})

// Built-in filters
const filterFns = {
  includesString: (row, columnId, value) => {
    const cellValue = row.getValue(columnId)?.toString().toLowerCase() ?? ''
    return cellValue.includes(value.toLowerCase())
  },
  equals: (row, columnId, value) => {
    return row.getValue(columnId) === value
  },
  // ... more filters
}
```

### Pagination
```typescript
// Client-side pagination
const paginatedRows = rows.slice(
  pageIndex * pageSize,
  (pageIndex + 1) * pageSize
)

// Server-side pagination
interface PaginationOptions {
  manualPagination?: boolean
  pageCount?: number
}
```

### Selection
```typescript
// Selection state
const selection: RowSelectionState = {
  'row-1': true,
  'row-3': true,
}

// Toggle selection
toggleRowSelected(rowId: string, value?: boolean) {
  const newSelection = {
    ...this.state.rowSelection,
    [rowId]: value ?? !this.state.rowSelection[rowId]
  }
  this.setRowSelection(newSelection)
}

// Range selection with shift-click
handleShiftClick(lastSelectedRow: string, currentRow: string) {
  const allRows = this.getRowModel().rows
  const lastIndex = allRows.findIndex(r => r.id === lastSelectedRow)
  const currentIndex = allRows.findIndex(r => r.id === currentRow)

  const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b)

  for (let i = start; i <= end; i++) {
    this.toggleRowSelected(allRows[i].id, true)
  }
}
```

### Virtualization
```typescript
// Virtual scrolling implementation
class Virtualizer {
  private container: HTMLElement
  private items: VirtualItem[]

  constructor(
    private getItems: () => any[],
    private estimateHeight: (index: number) => number,
    private overscan: number = 5
  ) {}

  calculate(items: any[], scrollTop: number, containerHeight: number) {
    // Binary search for start index
    let startIndex = this.findStartIndex(scrollTop)

    // Calculate visible items
    const visibleItems = []
    let accumulatedHeight = scrollTop

    for (let i = startIndex; i < items.length; i++) {
      const item = items[i]
      const height = this.estimateHeight(i)

      visibleItems.push({
        index: i,
        start: accumulatedHeight,
        end: accumulatedHeight + height,
        size: height,
        key: this.getKey(item)
      })

      accumulatedHeight += height

      if (accumulatedHeight > scrollTop + containerHeight) {
        break
      }
    }

    return visibleItems
  }
}

// Usage
const virtualModel = {
  virtualItems: this.virtualizer.calculate(
    rows,
    scrollTop,
    containerHeight
  ),
  totalSize: this.calculateTotalSize(rows),
  scrollToIndex: (index: number) => { /* ... */ },
  scrollToOffset: (offset: number) => { /* ... */ },
  measure: () => { /* ... */ }
}
```

## Data Access

### Accessor Pattern
```typescript
// Accessor functions
type AccessorFn<T> = (row: T) => any

// Deep key access
type DeepKeys<T> = T extends object
  ? { [K in keyof T]: K extends string
      ? T[K] extends object
        ? `${K}` | `${K}.${DeepKeys<T[K]>}`
        : `${K}`
      : never
    }[keyof T]
  : never

// Get value from row
getValue(columnId: string): any {
  const column = this.column

  // From accessorFn
  if (column.columnDef.accessorFn) {
    return column.columnDef.accessorFn(this.original)
  }

  // From accessorKey
  if (column.columnDef.accessorKey) {
    const key = column.columnDef.accessorKey
    return this.getValueByKey(this.original, key)
  }

  return undefined
}

private getValueByKey(obj: any, key: string): any {
  return key.split('.').reduce((o, k) => o?.[k], obj)
}
```

## Props Getters Implementation

### Table Props
```typescript
getTableProps(): TableProps {
  return {
    ref: this.mountRef,
    role: 'table',
    'aria-label': this.config.ariaLabel,
    'aria-describedby': this.config.ariaDescribedBy,
    'aria-rowcount': this.getRowModel().rows.length,
    'aria-colcount': this.getVisibleLeafColumns().length,
    'data-tablekit': ''
  }
}
```

### Header Props
```typescript
getHeaderProps(header: Header<T>): HeaderProps {
  return {
    ref: header.ref,
    role: 'columnheader',
    scope: 'col',
    'aria-colindex': header.index + 1,
    colSpan: header.colSpan,
    rowSpan: header.rowSpan,
    'aria-sort': this.getAriaSort(header.column),
    onClick: (e: MouseEvent) => this.handleHeaderClick(e, header),
    onMouseDown: (e: MouseEvent) => this.handleResizeMouseDown(e, header),
    onTouchStart: (e: TouchEvent) => this.handleResizeTouchStart(e, header),
    style: {
      width: `${header.getSize()}px`,
      minWidth: header.column.columnDef.minSize
        ? `${header.column.columnDef.minSize}px`
        : undefined,
      maxWidth: header.column.columnDef.maxSize
        ? `${header.column.columnDef.maxSize}px`
        : undefined
    }
  }
}
```

## React Adapter Architecture

### Context Provider
```typescript
interface TableContextValue<T> {
  table: Table<T>
  state: TableState<T>
}

const TableContext = createContext<TableContextValue<any> | null>(null)

export function TableProvider<T>({ children, table }: { children: ReactNode, table: Table<T> }) {
  const [state, setState] = useState(table.getState())

  useEffect(() => {
    const unsubscribe = table.subscribe(setState)
    return unsubscribe
  }, [table])

  return (
    <TableContext.Provider value={{ table, state }}>
      {children}
    </TableContext.Provider>
  )
}
```

### useTable Hook
```typescript
export function useTable<T>(config: TableConfig<T>) {
  const [table] = useState(() => createTable(config))
  const context = useContext(TableContext)

  if (!context) {
    throw new Error('useTable must be used within TableProvider')
  }

  const { table: tableInstance, state } = context

  // Return all table methods and state
  return {
    state,
    // Row models
    rows: tableInstance.getRowModel().rows,
    headerGroups: tableInstance.getHeaderGroups(),
    // Feature methods
    setSorting: (updater) => tableInstance.setSorting(updater),
    setColumnFilters: (updater) => tableInstance.setColumnFilters(updater),
    // ... more methods
  }
}
```

## Performance Optimizations

### 1. Memoization
- Row models are memoized
- Cell values cached
- Computed properties cached
- Only recompute when dependencies change

### 2. Lazy Evaluation
- Sorting only when getSortedRowModel() is called
- Filtering only when getFilteredRowModel() is called
- Pagination only when getPaginatedRowModel() is called
- Virtual items only when getVirtualRowModel() is called

### 3. Immutable Updates
- New state objects created
- Shallow equality checks
- Selective re-rendering
- Change detection

### 4. Efficient Filtering
- Filters applied in sequence
- Early exit on failure
- Optimized for common cases
- Batch operations

### 5. Virtual Scrolling
- Only render visible rows
- Overscan for smooth scrolling
- Binary search for index lookup
- Dynamic height support

## Error Handling

### Validation
- Validate column definitions
- Check accessor keys exist
- Verify filter functions are valid
- Sanitize user input

### Graceful Degradation
- Missing columns don't crash
- Invalid filters ignored
- Failed sorting preserves order
- Type errors caught at runtime

### Debug Mode
```typescript
interface TableConfig {
  debugAll?: boolean
  debugTable?: boolean
  debugHeaders?: boolean
  debugColumns?: boolean
  debugRows?: boolean
}
```

## Testing Strategy

### Unit Tests
- Each utility function tested
- All edge cases covered
- Mock-free testing
- Fast execution

### Integration Tests
- Feature combinations
- State management
- Props getters
- React adapter

### Performance Tests
- Large datasets (100K rows)
- Sort/filter benchmarks
- Memory usage
- Frame rate

### Accessibility Tests
- Keyboard navigation
- Screen reader compatibility
- ARIA attributes
- Focus management

## Build Configuration

### TypeScript
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "declaration": true,
    "declarationMap": true,
    "outDir": "./dist",
    "rootDir": "./src"
  }
}
```

### TSUPP
```typescript
import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: 'terser',
  terserOptions: {
    compress: {
      passes: 2
    }
  },
  bundle: true,
  treeshake: true,
  external: ['react', 'react-dom']
})
```

### Vitest
```typescript
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        global: {
          branches: 100,
          functions: 100,
          lines: 100,
          statements: 100
        }
      }
    }
  }
})
```

## Bundle Size Optimization

### Tree Shaking
- ESM modules
- Side-effect free
- Named exports
- Clear entry points

### Dead Code Elimination
- Remove unused features
- Minimize dependencies
- Eliminate polyfills
- Optimize imports

### Compression
- Terser for minification
- Gzip compression
- Brotli support
- Source maps

### Size Budget
- Core: < 5KB
- React adapter: < 2KB
- Total: < 7KB

## Development Workflow

### 1. Implementation Order
1. Core types and interfaces
2. State management
3. Table class
4. Feature modules
5. Props getters
6. React adapter
7. Testing
8. Documentation

### 2. Code Quality
- ESLint for code style
- Prettier for formatting
- TypeScript for type safety
- Husky for git hooks

### 3. CI/CD
- GitHub Actions for CI
- Automated testing
- Coverage reports
- Build verification
- NPM publication

### 4. Documentation
- Inline JSDoc
- README examples
- API reference
- Interactive demos
- Migration guides

## Migration Strategy

### Version 1.0
- Initial release
- All core features
- React adapter
- Documentation

### Version 1.1
- Performance improvements
- Bug fixes
- Minor features

### Version 2.0
- Breaking changes (if needed)
- New major features
- Migration guide

## Security Considerations

### Input Sanitization
- Escape CSV values
- Sanitize HTML output
- Validate user data
- Prevent XSS

### Performance Security
- Prevent DoS attacks
- Limit data size
- Debounce events
- Throttle rendering

## Accessibility Implementation

### ARIA Roles
```typescript
roles: {
  table: 'table',
  row: 'row',
  cell: 'cell',
  columnheader: 'columnheader',
  rowgroup: 'rowgroup'
}
```

### Keyboard Navigation
```typescript
const keyboardHandlers = {
  ArrowUp: navigateUp,
  ArrowDown: navigateDown,
  ArrowLeft: navigateLeft,
  ArrowRight: navigateRight,
  Space: toggleSelection,
  Enter: toggleSort,
  Home: navigateFirst,
  End: navigateLast
}
```

### Screen Reader Support
- Announce sort changes
- Describe selection state
- Read row counts
- Indicate expanded rows

## Future Enhancements

### Potential Features
- Tree-grid support
- Column grouping
- Aggregated rows
- Custom cell editors
- Drag and drop rows
- Responsive columns

### Performance Improvements
- Web Workers for sorting
- Incremental rendering
- Better virtualization
- Caching strategies

### Developer Experience
- Better TypeScript support
- More examples
- Playground tool
- Debugger extension
