# TableKit Documentation

Welcome to the TableKit documentation!

## 📚 Documentation

### Getting Started
- [Getting Started](GETTING_STARTED.md) - Quick start guide
- [API Reference](API_REFERENCE.md) - Complete API documentation

### Advanced Guides
- [Advanced Features](ADVANCED.md) - Advanced usage patterns

### Examples
- [Basic HTML Example](../examples/basic/) - Vanilla JavaScript
- [React Example](../examples/react/) - React implementation

## 📖 Full Documentation

Visit [tablekit.oxog.dev](https://tablekit.oxog.dev) for:
- Interactive examples
- Live demos
- Tutorials
- API reference

## 🚀 Quick Links

- [Installation](#installation) - How to install TableKit
- [Basic Usage](#basic-usage) - Get started in 5 minutes
- [React](#react) - Using with React

## Installation

```bash
npm install @oxog/tablekit
```

## Basic Usage

```typescript
import { createTable } from '@oxog/tablekit'

const table = createTable({
  data: users,
  columns: [
    { id: 'name', header: 'Name', accessorKey: 'name' },
    { id: 'email', header: 'Email', accessorKey: 'email' },
  ],
})
```

## React

```tsx
import { DataTable } from '@oxog/tablekit/react'

<DataTable data={data} columns={columns} />
```

## Need Help?

- 📖 [Full Documentation](https://tablekit.oxog.dev)
- 💬 [GitHub Issues](https://github.com/ersinkoc/tablekit/issues)
- 📧 [Contact](mailto:ersinkoc@example.com)

---

**Version:** 1.0.0  
**Last Updated:** 2026-01-12  
**Author:** Ersin KOÇ
