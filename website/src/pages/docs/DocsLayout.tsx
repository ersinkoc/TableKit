import { Link, Outlet, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const docsNavigation = [
  {
    title: 'Introduction',
    items: [
      { title: 'Getting Started', path: '/docs/getting-started' },
      { title: 'API Reference', path: '/docs/api-reference' },
    ],
  },
]

export default function DocsLayout() {
  const location = useLocation()

  return (
    <div className="container max-w-screen-2xl py-8">
      <div className="flex gap-8">
        <aside className="hidden w-64 shrink-0 lg:block">
          <nav className="sticky top-24 space-y-8">
            {docsNavigation.map((section) => (
              <div key={section.title}>
                <h4 className="mb-3 text-sm font-semibold">{section.title}</h4>
                <ul className="space-y-2">
                  {section.items.map((item) => (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`text-sm transition-colors hover:text-foreground ${
                          location.pathname === item.path
                            ? 'text-foreground font-medium'
                            : 'text-foreground/60'
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </aside>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
