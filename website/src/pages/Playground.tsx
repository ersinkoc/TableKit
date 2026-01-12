import { useState } from 'react'
import CodeBlock from '../components/code/CodeBlock'

const sampleData = `const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Moderator', status: 'Active' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' },
]`

const basicConfig = `import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: sampleData,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name', enableSorting: true },
    { id: 'email', header: 'Email', accessorKey: 'email' },
    { id: 'role', header: 'Role', accessorKey: 'role' },
    { id: 'status', header: 'Status', accessorKey: 'status' },
  ],
  enableSorting: true,
  enableFiltering: true,
  enablePagination: true,
})`

const withFeatures = `const table = createTable({
  data: sampleData,
  columns: [
    {
      id: 'name',
      header: 'Name',
      accessorKey: 'name',
      enableSorting: true,
      enableFiltering: true,
      cell: ({ getValue }) => <strong>{getValue()}</strong>
    },
    {
      id: 'email',
      header: 'Email',
      accessorKey: 'email',
      cell: ({ getValue }) => (
        <a href={\`mailto:\${getValue()}\`} className="text-blue-600 hover:underline">
          {getValue()}
        </a>
      )
    },
    {
      id: 'role',
      header: 'Role',
      accessorKey: 'role',
      cell: ({ getValue }) => {
        const role = getValue()
        const colors = {
          Admin: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
          Moderator: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
          User: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
        }
        return (
          <span className={\`px-2 py-1 rounded text-xs font-medium \${colors[role]}\`}>
            {role}
          </span>
        )
      }
    },
    {
      id: 'status',
      header: 'Status',
      accessorKey: 'status',
      cell: ({ getValue }) => {
        const status = getValue()
        const isActive = status === 'Active'
        return (
          <div className="flex items-center gap-2">
            <div className={\`h-2 w-2 rounded-full \${isActive ? 'bg-green-500' : 'bg-gray-300'}\`} />
            {status}
          </div>
        )
      }
    },
  ],
  enableSorting: true,
  enableFiltering: true,
  enablePagination: true,
  enableRowSelection: true,
  enableColumnVisibility: true,
  enableColumnOrdering: true,
})`

export default function Playground() {
  const [selectedExample, setSelectedExample] = useState<'basic' | 'advanced'>('basic')

  return (
    <div className="flex flex-col">
      <section className="py-12">
        <div className="container max-w-screen-2xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Playground
            </h1>
            <p className="text-lg leading-8 text-foreground/60">
              Experiment with TableKit configuration options and see the generated code.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container max-w-screen-2xl">
          <div className="mb-8 flex gap-4">
            <button
              onClick={() => setSelectedExample('basic')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedExample === 'basic'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Basic Configuration
            </button>
            <button
              onClick={() => setSelectedExample('advanced')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                selectedExample === 'advanced'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              Advanced Features
            </button>
          </div>

          {selectedExample === 'basic' && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4">Sample Data</h2>
                <CodeBlock code={sampleData} language="typescript" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4">Basic Configuration</h2>
                <CodeBlock code={basicConfig} language="typescript" />
              </div>
            </div>
          )}

          {selectedExample === 'advanced' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Advanced Configuration</h2>
              <CodeBlock code={withFeatures} language="tsx" />
            </div>
          )}
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <div className="rounded-2xl border border-border bg-gradient-to-r from-blue-50 to-purple-50 p-8 text-center dark:from-blue-950/50 dark:to-purple-950/50">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Try it in your project
            </h2>
            <p className="text-lg text-foreground/60 mb-8 max-w-2xl mx-auto">
              Install TableKit and start building your own data tables with these examples.
            </p>
            <a
              href="https://www.npmjs.com/package/@oxog/tablekit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition-opacity"
            >
              Install from NPM
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
