# Getting Started with TableKit

Welcome to TableKit! This guide will help you get up and running quickly.

## Installation

```bash
npm install @oxog/tablekit
```

## Quick Example

```typescript
import { createTable } from '@oxog/tablekit'

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
]

const table = createTable({
  data,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
  ],
})

console.log(table.getRowModel().rows)
```

## React Example

```tsx
import { DataTable } from '@oxog/tablekit/react'

function App() {
  return (
    <DataTable
      data={data}
      columns={columns}
      enableSorting
      enableFiltering
      enablePagination
    />
  )
}
```

## Next Steps

- Read the full [API Documentation](API_REFERENCE.md)
- Check out [Examples](../examples/)
- Learn about [Advanced Features](ADVANCED.md)

## Need Help?

- Visit our [Documentation Website](https://tablekit.oxog.dev)
- Open an [Issue](https://github.com/ersinkoc/tablekit/issues)
