import { Link } from 'react-router-dom'
import { ArrowRight, Github, Download, Star, GitFork, Zap, Shield, Layers, Code } from 'lucide-react'
import CodeBlock from '../components/code/CodeBlock'

const quickStartCode = `import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name', enableSorting: true },
    { id: 'email', header: 'Email', accessorKey: 'email' },
    { id: 'role', header: 'Role', accessorKey: 'role' },
  ],
  enableSorting: true,
  enableFiltering: true,
  enablePagination: true,
})`

const reactCode = `import { DataTable } from '@oxog/tablekit/react'

export default function UserTable() {
  return (
    <DataTable
      data={users}
      columns={columns}
      enableSorting
      enableFiltering
      enablePagination
      enableRowSelection
    />
  )
}`

const features = [
  {
    icon: <Layers className="h-6 w-6" />,
    title: 'Headless Architecture',
    description: 'Complete control over your UI with props getters pattern. Build any design system.',
  },
  {
    icon: <Zap className="h-6 w-6" />,
    title: 'Zero Dependencies',
    description: 'No runtime dependencies. Tree-shakeable and optimized for minimal bundle size.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Type Safe',
    description: 'Full TypeScript support with strict mode. Complete type safety throughout.',
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: 'React Ready',
    description: 'Hooks, components, and context provider for seamless React integration.',
  },
]

const capabilities = [
  'Sorting (Single & Multi-column)',
  'Filtering (10+ built-in types)',
  'Pagination (Client & Server-side)',
  'Selection (Single & Multi-row)',
  'Column Visibility & Ordering',
  'Column Resizing & Pinning',
  'Virtualization (100K+ rows)',
  'Export (CSV & JSON)',
  'Keyboard Navigation',
  'Accessibility (WAI-ARIA)',
]

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-blue-50/0 via-blue-50/50 to-transparent dark:from-blue-950/0 dark:via-blue-950/30" />
        <div className="container max-w-screen-2xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Headless Data Table
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}Library
              </span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-foreground/60">
              A powerful, zero-dependency, headless data table library with sorting, filtering, pagination, virtualization, and React integration.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition-opacity"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://github.com/ersinkoc/tablekit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-foreground/60">
              <div className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                <span>Zero Dependencies</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>Type Safe</span>
              </div>
              <div className="flex items-center gap-2">
                <GitFork className="h-4 w-4" />
                <span>MIT Licensed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
            Everything you need to build powerful data tables
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="rounded-lg border border-border bg-card p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
            Capabilities
          </h2>
          <div className="mx-auto max-w-3xl">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <div key={index} className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm font-medium">{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">
            Quick Start
          </h2>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold mb-4">Vanilla JavaScript / TypeScript</h3>
              <CodeBlock code={quickStartCode} language="typescript" filename="example.ts" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">React</h3>
              <CodeBlock code={reactCode} language="tsx" filename="Example.tsx" />
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/docs/getting-started"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
            >
              View full documentation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <div className="rounded-2xl border border-border bg-gradient-to-r from-blue-50 to-purple-50 p-8 text-center dark:from-blue-950/50 dark:to-purple-950/50">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Ready to get started?
            </h2>
            <p className="text-lg text-foreground/60 mb-8 max-w-2xl mx-auto">
              Install TableKit and start building beautiful data tables in minutes.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link
                to="/docs/getting-started"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition-opacity"
              >
                Read the Docs
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://www.npmjs.com/package/@oxog/tablekit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-6 py-3 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Download className="h-4 w-4" />
                NPM Package
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
