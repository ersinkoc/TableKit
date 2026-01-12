import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95">
      <div className="container max-w-screen-2xl py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">TableKit</h3>
            <p className="text-sm text-foreground/60">
              A powerful, zero-dependency, headless data table library with sorting, filtering, pagination, virtualization, and React integration.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Documentation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/docs/getting-started" className="text-foreground/60 hover:text-foreground/80 transition-colors">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link to="/docs/api-reference" className="text-foreground/60 hover:text-foreground/80 transition-colors">
                  API Reference
                </Link>
              </li>
              <li>
                <Link to="/examples" className="text-foreground/60 hover:text-foreground/80 transition-colors">
                  Examples
                </Link>
              </li>
              <li>
                <Link to="/playground" className="text-foreground/60 hover:text-foreground/80 transition-colors">
                  Playground
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Community</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/ersinkoc/tablekit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-foreground/80 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.npmjs.com/package/@oxog/tablekit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-foreground/80 transition-colors"
                >
                  NPM
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Resources</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/ersinkoc/tablekit/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-foreground/80 transition-colors"
                >
                  License
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ersinkoc/tablekit/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground/60 hover:text-foreground/80 transition-colors"
                >
                  Issues
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border/40 pt-8 md:flex-row">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Ersin KOÇ. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <span>Made with ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
