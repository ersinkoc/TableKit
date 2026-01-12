import { describe, it, expect } from 'vitest'
import { sortingFns, getSortingFn } from '../../../src/utils/sort-fns'

interface TestRow {
  id: string
  name: string
  age: number
  createdAt: Date
  tags: string[]
}

const mockRow = (data: Partial<TestRow>): any => ({
  getValue: (columnId: string) => {
    return (data as any)[columnId]
  }
})

describe('sortingFns', () => {
  describe('alphanumeric', () => {
    it('should sort strings with numbers naturally', () => {
      const rowA = mockRow({ name: 'Item 1' })
      const rowB = mockRow({ name: 'Item 10' })
      const rowC = mockRow({ name: 'Item 2' })

      expect(sortingFns.alphanumeric(rowA, rowB, 'name')).toBeLessThan(0)
      expect(sortingFns.alphanumeric(rowB, rowC, 'name')).toBeLessThan(0)
      expect(sortingFns.alphanumeric(rowA, rowC, 'name')).toBeLessThan(0)
    })

    it('should be case insensitive', () => {
      const rowA = mockRow({ name: 'apple' })
      const rowB = mockRow({ name: 'Banana' })

      expect(sortingFns.alphanumeric(rowA, rowB, 'name')).toBeLessThan(0)
    })

    it('should handle undefined values', () => {
      const rowA = mockRow({ name: undefined })
      const rowB = mockRow({ name: 'apple' })

      expect(sortingFns.alphanumeric(rowA, rowB, 'name')).toBe(1)
      expect(sortingFns.alphanumeric(rowB, rowA, 'name')).toBe(-1)
    })
  })

  describe('alphanumericCaseSensitive', () => {
    it('should be case sensitive', () => {
      const rowA = mockRow({ name: 'Apple' })
      const rowB = mockRow({ name: 'apple' })

      expect(sortingFns.alphanumericCaseSensitive(rowA, rowB, 'name')).toBeGreaterThan(0)
    })
  })

  describe('text', () => {
    it('should sort strings case insensitive', () => {
      const rowA = mockRow({ name: 'zebra' })
      const rowB = mockRow({ name: 'Apple' })

      expect(sortingFns.text(rowA, rowB, 'name')).toBeGreaterThan(0)
      expect(sortingFns.text(rowB, rowA, 'name')).toBeLessThan(0)
    })
  })

  describe('textCaseSensitive', () => {
    it('should sort strings case sensitive', () => {
      const rowA = mockRow({ name: 'Zebra' })
      const rowB = mockRow({ name: 'apple' })

      expect(sortingFns.textCaseSensitive(rowA, rowB, 'name')).toBeGreaterThan(0)
    })
  })

  describe('datetime', () => {
    it('should sort dates chronologically', () => {
      const date1 = new Date('2025-01-01')
      const date2 = new Date('2025-01-02')
      const date3 = new Date('2025-01-03')

      const rowA = mockRow({ createdAt: date1 })
      const rowB = mockRow({ createdAt: date2 })
      const rowC = mockRow({ createdAt: date3 })

      expect(sortingFns.datetime(rowA, rowB, 'createdAt')).toBeLessThan(0)
      expect(sortingFns.datetime(rowB, rowC, 'createdAt')).toBeLessThan(0)
    })

    it('should convert string dates to timestamps', () => {
      const rowA = mockRow({ createdAt: '2025-01-01' })
      const rowB = mockRow({ createdAt: '2025-01-02' })

      expect(sortingFns.datetime(rowA, rowB, 'createdAt')).toBeLessThan(0)
    })
  })

  describe('basic', () => {
    it('should sort numbers', () => {
      const rowA = mockRow({ age: 25 })
      const rowB = mockRow({ age: 30 })

      expect(sortingFns.basic(rowA, rowB, 'age')).toBeLessThan(0)
      expect(sortingFns.basic(rowB, rowA, 'age')).toBeGreaterThan(0)
    })

    it('should sort strings', () => {
      const rowA = mockRow({ name: 'a' })
      const rowB = mockRow({ name: 'b' })

      expect(sortingFns.basic(rowA, rowB, 'name')).toBeLessThan(0)
    })
  })
})

describe('getSortingFn', () => {
  it('should return built-in sorting function', () => {
    const fn = getSortingFn('alphanumeric')
    expect(fn).toBeDefined()
    expect(fn).toBe(sortingFns.alphanumeric)
  })

  it('should return custom sorting function', () => {
    const customFn = (rowA: any, rowB: any, columnId: string) => 0
    const customFns = { custom: customFn }

    const fn = getSortingFn('custom', customFns)
    expect(fn).toBe(customFn)
  })

  it('should return undefined for non-existent function', () => {
    const fn = getSortingFn('nonExistent')
    expect(fn).toBeUndefined()
  })
})
