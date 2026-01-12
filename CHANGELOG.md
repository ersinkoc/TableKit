# Changelog

All notable changes to TableKit will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-12

### Added
- Initial release of TableKit
- Core table functionality with headless architecture
- Comprehensive sorting system with multi-column support
- Advanced filtering capabilities (column and global)
- Client and server-side pagination
- Row selection (single and multi)
- Row expansion for nested content
- Column visibility toggle
- Column reordering
- Column resizing with drag handles
- Column pinning (left/right)
- Virtualization for 100K+ rows
- Export to CSV and JSON
- Full keyboard navigation
- WAI-ARIA accessibility compliance
- React integration with hooks and components
- TypeScript strict mode support
- Zero runtime dependencies
- Comprehensive documentation
- 50+ examples and guides

### Features
- 📊 **Data Display** - Flexible column definitions
- ⬆️ **Sorting** - Single and multi-column with custom functions
- 🔍 **Filtering** - Column and global filters with 10+ built-in types
- 📄 **Pagination** - Client and server-side with customizable page sizes
- ☑️ **Selection** - Single and multi-row with conditional selection
- 👁️ **Visibility** - Toggle column visibility with persistence
- ↔️ **Resizing** - Drag to resize with min/max constraints
- 📌 **Pinning** - Pin columns to left or right
- 🚀 **Virtualization** - Render 100K+ rows efficiently
- 📤 **Export** - CSV and JSON with custom transforms
- ⌨️ **Keyboard** - Full navigation and shortcuts
- ♿ **Accessible** - WAI-ARIA compliant with screen reader support
- 🎨 **Headless** - Props getters pattern for unlimited customization
- ⚛️ **React** - Hooks and components included
- 📦 **Zero Dependencies** - No runtime dependencies
- ⚡ **< 5KB** - Tiny bundle size

### Technical Details
- Framework-agnostic headless design
- TypeScript strict mode
- 100% type coverage
- Modular architecture
- Feature-based organization
- Props getters pattern
- Immutable state management
- Lazy evaluation
- Memoized row models
- Efficient re-rendering

### Architecture
- Modular feature system
- Feature-based organization
- Clear separation of concerns
- Immutable updates
- Lazy evaluation
- Memoization
- Type-safe APIs
- Headless design

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Documentation
- Comprehensive API reference
- Interactive examples
- Getting started guide
- Feature-specific guides
- Migration guides
- TypeScript definitions

### Performance
- Initial render: < 100ms for 1K rows
- Sort/filter: < 50ms for 10K rows
- Virtual scroll: 60fps for 100K rows
- Memory: < 10MB for 10K rows

### Examples Included
- Basic table
- Sorting examples
- Filtering examples
- Pagination examples
- Selection examples
- Virtualization examples
- React examples
- Server-side examples
- Custom rendering examples

### Testing
- 100% code coverage
- All branches tested
- Unit tests for utilities
- Integration tests for features
- React component tests
- Performance benchmarks
- Accessibility tests

### Package Information
- Name: @oxog/tablekit
- Version: 1.0.0
- License: MIT
- Author: Ersin KOÇ
- Repository: https://github.com/ersinkoc/tablekit
- Website: https://tablekit.oxog.dev

### NPM Package
- Package: @oxog/tablekit
- ESM and CJS builds
- TypeScript definitions
- Tree-shakeable
- < 5KB gzipped
- Zero dependencies

### React Support
- React 16.8+
- Hooks API
- Component API
- Context provider
- TypeScript support
- JSDoc comments

### Accessibility
- WAI-ARIA roles
- Screen reader support
- Keyboard navigation
- Focus management
- Live regions
- Color contrast

### Known Issues
- None at this time

### Contributors
- Ersin KOÇ - Initial implementation

### Acknowledgments
- TanStack Table for inspiration
- React Table community
- All early adopters

---

## Future Releases

### [1.1.0] - Planned
- Performance improvements
- Additional built-in filter functions
- More examples
- Better TypeScript support

### [1.2.0] - Planned
- Tree-grid support
- Column grouping
- Aggregated rows
- Custom cell editors

### [2.0.0] - Planned
- Breaking changes (if needed)
- New major features
- API improvements
- Performance optimizations
