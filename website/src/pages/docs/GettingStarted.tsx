import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'

const installCode = `# npm
npm install @oxog/tablekit

# yarn
yarn add @oxog/tablekit

# pnpm
pnpm add @oxog/tablekit`

const basicExample = `import { createTable } from '@oxog/tablekit'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
}

const data: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
]

const table = createTable({
  data,
  columns: [
    {
      id: 'name',
      header: 'Name',
      accessorKey: 'name',
      enableSorting: true,
      enableFiltering: true
    },
    {
      id: 'email',
      header: 'Email',
      accessorKey: 'email',
      enableSorting: true
    },
    {
      id: 'role',
      header: 'Role',
      accessorKey: 'role'
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status'
    },
  ],
  enableSorting: true,
  enableFiltering: true,
  enablePagination: true,
  enableRowSelection: true,
})

// Get props for rendering
const tableProps = table.getTableProps()
const headerGroups = table.getHeaderGroups()
const rowModel = table.getRowModel()

// Access state
const sorting = table.getSorting()
const pagination = table.getPagination()

// Update state
table.setSorting([{ id: 'name', desc: false }])
table.setPagination({ pageIndex: 0, pageSize: 10 })`

const reactExample = `import React from 'react'
import { DataTable } from '@oxog/tablekit/react'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
}

const columns = [
  { id: 'name', header: 'Name', accessorKey: 'name', enableSorting: true },
  { id: 'email', header: 'Email', accessorKey: 'email', enableSorting: true },
  { id: 'role', header: 'Role', accessorKey: 'role' },
  { id: 'status', header: 'Status', accessorKey: 'status' },
]

const data: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
]

export default function UserTable() {
  return (
    <DataTable
      data={data}
      columns={columns}
      enableSorting
      enableFiltering
      enablePagination
      enableRowSelection
      onRowClick={(row) => console.log('Row clicked:', row.original)}
      onSelectionChange={(selection) => console.log('Selection changed:', selection)}
    />
  )
}`

const reactHooksExample = `import React from 'react'
import { useTable, TableProvider } from '@oxog/tablekit/react'
import { Table } from '@oxog/tablekit/react'

function MyTable({ data, columns }) {
  const table = useTable({
    data,
    columns,
    enableSorting: true,
    enableFiltering: true,
  })

  return (
    <table {...table.getTableProps()}>
      <thead>
        {table.headerGroups.map(headerGroup => (
          <tr {...table.getHeaderGroupProps(headerGroup)}>
            {headerGroup.headers.map(header => (
              <th {...table.getHeaderProps(header)}>
                {header.renderHeader()}
                {header.column.getIsSorted() === 'asc' && ' 🔼'}
                {header.column.getIsSorted() === 'desc' && ' 🔽'}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...table.getTableBodyProps()}>
        {table.rows.map(row => (
          <tr {...table.getRowProps(row)}>
            {row.cells.map(cell => (
              <td {...table.getCellProps(cell)}>
                {cell.renderCell()}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function App() {
  return (
    <TableProvider>
      <MyTable data={data} columns={columns} />
    </TableProvider>
  )
}`

export default function GettingStarted() {
  return (
    <article className="prose prose-slate dark:prose-invert max-w-none">
      <h1>Getting Started</h1>
      <p>
        TableKit is a powerful, zero-dependency, headless data table library. It provides all the
        functionality you need to build powerful data tables with sorting, filtering, pagination,
        virtualization, and more.
      </p>

      <h2>Installation</h2>
      <p>Install TableKit using your favorite package manager:</p>
      <CodeBlock code={installCode} language="bash" />

      <h2>Quick Start</h2>

      <h3>Vanilla JavaScript / TypeScript</h3>
      <p>
        For basic usage without React, you can use the core TableKit library. This gives you
        full control over your UI with the props getters pattern.
      </p>
      <CodeBlock code={basicExample} language="typescript" filename="example.ts" />

      <h3>React</h3>
      <p>
        For React applications, we provide a convenient DataTable component that handles all the
        rendering for you.
      </p>
      <CodeBlock code={reactExample} language="tsx" filename="UserTable.tsx" />

      <h3>React with Hooks (Advanced)</h3>
      <p>
        For more control, you can use the hooks and components directly. This gives you full
        control over your UI while still benefiting from React integration.
      </p>
      <CodeBlock code={reactHooksExample} language="tsx" filename="App.tsx" />

      <h2>Next Steps</h2>
      <ul>
        <li>
          <Link to="/docs/api-reference" className="inline-flex items-center gap-1">
            Learn more about the API
            <ArrowRight className="h-4 w-4" />
          </Link>
        </li>
        <li>
          <a
            href="https://www.npmjs.com/package/@oxog/tablekit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1"
          >
            View on NPM
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </li>
        <li>
          <Link to="/examples" className="inline-flex items-center gap-1">
            See examples
            <ArrowRight className="h-4 w-4" />
          </Link>
        </li>
      </ul>
    </article>
  )
}
