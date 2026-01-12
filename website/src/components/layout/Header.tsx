import { Link, useLocation } from 'react-router-dom'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import { useState } from 'react'

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/docs/getting-started', label: 'Docs' },
    { path: '/examples', label: 'Examples' },
    { path: '/playground', label: 'Playground' },
  ]

  return (
    <header
      className="sticky top-0 z-50 w-full border-b backdrop-blur"
      style={{
        borderColor: 'hsl(var(--border) / 0.4)',
        backgroundColor: 'hsl(var(--background) / 0.95)',
      }}
    >
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" />
              <path d="M3 15h18" />
              <path d="M9 3v18" />
              <path d="M15 3v18" />
            </svg>
            <span className="font-bold text-xl">TableKit</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  location.pathname === item.path
                    ? 'text-foreground'
                    : 'text-foreground/60'
                }`}
                style={{
                  '--tw-text-opacity': location.pathname === item.path ? 1 : 0.6,
                } as React.CSSProperties}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1'
                }}
                onMouseLeave={(e) => {
                  if (location.pathname !== item.path) {
                    e.currentTarget.style.opacity = '0.6'
                  }
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
          <button
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors h-9 py-2 w-9"
            style={{
              backgroundColor: 'hsl(var(--accent))',
              color: 'hsl(var(--accent-foreground))',
            }}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </button>
          <a
            href="https://github.com/ersinkoc/tablekit"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border shadow-sm h-9 py-2 px-4"
            style={{
              borderColor: 'hsl(var(--input))',
              backgroundColor: 'hsl(var(--background))',
              color: 'hsl(var(--foreground))',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'hsl(var(--accent))'
              e.currentTarget.style.color = 'hsl(var(--accent-foreground))'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'hsl(var(--background))'
              e.currentTarget.style.color = 'hsl(var(--foreground))'
            }}
          >
            GitHub
          </a>
          <button
            className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors h-9 py-2 w-9"
            style={{
              backgroundColor: 'hsl(var(--accent))',
              color: 'hsl(var(--accent-foreground))',
            }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            borderColor: 'hsl(var(--border) / 0.4)',
          }}
        >
          <nav className="container flex max-w-screen-2xl flex-col gap-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`transition-colors ${
                  location.pathname === item.path
                    ? 'text-foreground'
                    : 'text-foreground/60'
                }`}
                style={{
                  opacity: location.pathname === item.path ? 1 : 0.6,
                }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/ersinkoc/tablekit"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border shadow-sm h-9 py-2 px-4 w-fit"
              style={{
                borderColor: 'hsl(var(--input))',
                backgroundColor: 'hsl(var(--background))',
                color: 'hsl(var(--foreground))',
              }}
            >
              GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
