import { useTheme } from '../../contexts/ThemeContext'
import { highlight } from '@oxog/codeshine'
import { useMemo } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
}

export default function CodeBlock({
  code,
  language = 'typescript',
  filename,
  showLineNumbers = true,
  highlightLines = [],
}: CodeBlockProps) {
  const { theme } = useTheme()

  const highlightedCode = useMemo(() => {
    return highlight(code, {
      language,
      theme: theme === 'dark' ? 'githubDark' : 'githubLight',
      showLineNumbers: showLineNumbers,
      highlightLines: highlightLines,
    })
  }, [code, language, theme, showLineNumbers, highlightLines])

  return (
    <div className="my-6 overflow-hidden rounded-lg border" style={{ borderColor: 'hsl(var(--border))' }}>
      {filename && (
        <div className="border-b px-4 py-2 text-sm font-medium" style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--muted) / 0.5)', color: 'hsl(var(--muted-foreground))' }}>
          {filename}
        </div>
      )}
      <div className="text-sm">
        <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
      </div>
    </div>
  )
}
