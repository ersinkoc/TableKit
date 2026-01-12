import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import DocsLayout from './pages/docs/DocsLayout'
import GettingStarted from './pages/docs/GettingStarted'
import APIReference from './pages/docs/APIReference'
import Examples from './pages/Examples'
import Playground from './pages/Playground'

function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="docs" element={<DocsLayout />}>
            <Route path="getting-started" element={<GettingStarted />} />
            <Route path="api-reference" element={<APIReference />} />
          </Route>
          <Route path="examples" element={<Examples />} />
          <Route path="playground" element={<Playground />} />
        </Route>
      </Routes>
    </ThemeProvider>
  )
}

export default App
