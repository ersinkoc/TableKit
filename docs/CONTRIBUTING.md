# Contributing to TableKit

Thank you for your interest in contributing to TableKit! This guide will help you get started.

## Development Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn or pnpm

### Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/tablekit.git
   cd tablekit
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start development:
   ```bash
   npm run dev
   ```

## Building

```bash
npm run build
```

## Testing

```bash
npm test
npm run test:coverage
```

## Code Style

We use ESLint and Prettier for code formatting:

```bash
npm run lint
npm run format
```

## Project Structure

```
src/
├── core/           # Core classes (Table, Column, Row, etc.)
├── features/       # Feature modules (sorting, filtering, etc.)
├── utils/         # Utility functions
├── props/         # Props getters
├── adapters/      # Framework adapters (React, etc.)
└── types.ts      # TypeScript types
```

## Guidelines

### Code Style
- Use TypeScript for all new code
- Follow existing patterns
- Add comments for complex logic
- Use meaningful variable names

### Commits
Follow conventional commits:
- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation
- `refactor:` refactoring
- `test:` testing

### Pull Requests
1. Create feature branch from `main`
2. Make changes
3. Add/update tests
4. Update documentation
5. Submit PR

## Questions?

- Open an issue
- Start a discussion
- Contact: ersinkoc@example.com

Thank you for contributing!
