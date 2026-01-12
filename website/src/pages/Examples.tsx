import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const examples = [
  {
    title: 'Basic Table',
    description: 'A simple table with sorting and pagination',
    tags: ['React', 'TypeScript'],
    path: '/examples/basic',
  },
  {
    title: 'Server-Side Pagination',
    description: 'Handle large datasets with server-side pagination',
    tags: ['React', 'TypeScript', 'API'],
    path: '/examples/server-pagination',
  },
  {
    title: 'Custom Cell Rendering',
    description: 'Render custom content in table cells',
    tags: ['React', 'TypeScript', 'Custom UI'],
    path: '/examples/custom-cells',
  },
  {
    title: 'Row Selection',
    description: 'Single and multi-row selection with actions',
    tags: ['React', 'TypeScript', 'Selection'],
    path: '/examples/row-selection',
  },
  {
    title: 'Column Visibility',
    description: 'Toggle column visibility with persistence',
    tags: ['React', 'TypeScript', 'Persistence'],
    path: '/examples/column-visibility',
  },
  {
    title: 'Virtualization',
    description: 'Render thousands of rows efficiently',
    tags: ['React', 'TypeScript', 'Performance'],
    path: '/examples/virtualization',
  },
]

export default function Examples() {
  return (
    <div className="flex flex-col">
      <section className="py-12">
        <div className="container max-w-screen-2xl">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Examples
            </h1>
            <p className="text-lg leading-8 text-foreground/60">
              Explore real-world examples of TableKit in action. Each example demonstrates
              different features and use cases.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container max-w-screen-2xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {examples.map((example, index) => (
              <div
                key={index}
                className="group rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg"
              >
                <h3 className="text-lg font-semibold mb-2">{example.title}</h3>
                <p className="text-sm text-foreground/60 mb-4">{example.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {example.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  to={example.path}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:opacity-80 transition-opacity"
                >
                  View Example
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-screen-2xl">
          <div className="rounded-2xl border border-border bg-gradient-to-r from-blue-50 to-purple-50 p-8 text-center dark:from-blue-950/50 dark:to-purple-950/50">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Want to see more examples?
            </h2>
            <p className="text-lg text-foreground/60 mb-8 max-w-2xl mx-auto">
              Check out our GitHub repository for additional examples and community contributions.
            </p>
            <a
              href="https://github.com/ersinkoc/tablekit/tree/main/examples"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow hover:opacity-90 transition-opacity"
            >
              View on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
