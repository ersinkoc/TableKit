# Advanced Features Guide

## Custom Cell Rendering

### Basic Cell

```tsx
const columns = [
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    cell: ({ getValue }) => <strong>{getValue()}</strong>
  }
]
```

### Conditional Rendering

```tsx
const columns = [
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    cell: ({ getValue }) => {
      const status = getValue()
      const color = status === 'Active' ? 'green' : 'red'
      return <span style={{ color }}>{status}</span>
    }
  }
]
```

## Custom Sorting

### Built-in Sort Functions

```tsx
const columns = [
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    sortingFn: 'alphanumeric'
  }
]
```

### Custom Sort Function

```tsx
const columns = [
  {
    id: 'priority',
    header: 'Priority',
    accessorKey: 'priority',
    sortingFn: (rowA, rowB, columnId) => {
      const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 }
      const a = priorityOrder[rowA.getValue(columnId)] || 0
      const b = priorityOrder[rowB.getValue(columnId)] || 0
      return a - b
    }
  }
]
```

## Server-Side Pagination

```tsx
import { useTable } from '@oxog/tablekit/react'

function ServerSideTable() {
  const table = useTable({
    data,
    columns,
    enablePagination: true,
    manualPagination: true,
    pageCount: totalPages,
  })

  useEffect(() => {
    const { pageIndex, pageSize } = table.getState().pagination
    fetchData({ page: pageIndex, pageSize })
  }, [table.getState().pagination])
}
```

## Virtualization

```tsx
<VirtualTable
  data={largeDataset}
  columns={columns}
  height={600}
  estimatedRowHeight={50}
  overscan={5}
/>
```

## Export Data

### Export to CSV

```typescript
const csv = table.exportToCSV()
table.downloadCSV(csv, 'data.csv')
```

### Export to JSON

```typescript
const json = table.exportToJSON()
table.downloadJSON(json, 'data.json')
```

For more examples, visit our examples folder.
