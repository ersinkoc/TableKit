import { describe, it, expect } from 'vitest'
import { filterFns, getFilterFn } from '../../../src/utils/filter-fns'

interface TestRow {
  id: string
  name: string
  status: string
  age: number
  tags: string[]
  score?: number
}

const mockRow = (data: Partial<TestRow>): any => ({
  getValue: (columnId: string) => {
    return (data as any)[columnId]
  }
})

describe('filterFns', () => {
  describe('includesString', () => {
    it('should filter strings case insensitively', () => {
      const row = mockRow({ name: 'John Doe' })

      expect(filterFns.includesString(row, 'name', 'John')).toBe(true)
      expect(filterFns.includesString(row, 'name', 'john')).toBe(true)
      expect(filterFns.includesString(row, 'name', 'Jane')).toBe(false)
    })

    it('should return true for empty filter value', () => {
      const row = mockRow({ name: 'John' })
      expect(filterFns.includesString(row, 'name', '')).toBe(true)
    })

    it('should return false for null/undefined cell value', () => {
      const row = mockRow({ name: null })
      expect(filterFns.includesString(row, 'name', 'John')).toBe(false)
    })
  })

  describe('includesStringSensitive', () => {
    it('should filter strings case sensitively', () => {
      const row = mockRow({ name: 'John Doe' })

      expect(filterFns.includesStringSensitive(row, 'name', 'John')).toBe(true)
      expect(filterFns.includesStringSensitive(row, 'name', 'john')).toBe(false)
    })
  })

  describe('equalsString', () => {
    it('should filter with case insensitive equality', () => {
      const row = mockRow({ status: 'active' })

      expect(filterFns.equalsString(row, 'status', 'active')).toBe(true)
      expect(filterFns.equalsString(row, 'status', 'Active')).toBe(true)
      expect(filterFns.equalsString(row, 'status', 'pending')).toBe(false)
    })
  })

  describe('equalsStringSensitive', () => {
    it('should filter with case sensitive equality', () => {
      const row = mockRow({ status: 'Active' })

      expect(filterFns.equalsStringSensitive(row, 'status', 'Active')).toBe(true)
      expect(filterFns.equalsStringSensitive(row, 'status', 'active')).toBe(false)
    })
  })

  describe('arrIncludes', () => {
    it('should check if array includes value', () => {
      const row = mockRow({ tags: ['tag1', 'tag2', 'tag3'] })

      expect(filterFns.arrIncludes(row, 'tags', 'tag1')).toBe(true)
      expect(filterFns.arrIncludes(row, 'tags', 'tag4')).toBe(false)
    })
  })

  describe('arrIncludesAll', () => {
    it('should check if array includes all values', () => {
      const row = mockRow({ tags: ['tag1', 'tag2', 'tag3'] })

      expect(filterFns.arrIncludesAll(row, 'tags', ['tag1', 'tag2'])).toBe(true)
      expect(filterFns.arrIncludesAll(row, 'tags', ['tag1', 'tag4'])).toBe(false)
    })

    it('should return true for empty filter array', () => {
      const row = mockRow({ tags: ['tag1', 'tag2'] })
      expect(filterFns.arrIncludesAll(row, 'tags', [])).toBe(true)
    })
  })

  describe('arrIncludesSome', () => {
    it('should check if array includes some values', () => {
      const row = mockRow({ tags: ['tag1', 'tag2', 'tag3'] })

      expect(filterFns.arrIncludesSome(row, 'tags', ['tag1', 'tag4'])).toBe(true)
      expect(filterFns.arrIncludesSome(row, 'tags', ['tag4', 'tag5'])).toBe(false)
    })

    it('should return true for empty filter array', () => {
      const row = mockRow({ tags: ['tag1', 'tag2'] })
      expect(filterFns.arrIncludesSome(row, 'tags', [])).toBe(true)
    })
  })

  describe('equals', () => {
    it('should check strict equality', () => {
      const row = mockRow({ status: 'active' })

      expect(filterFns.equals(row, 'status', 'active')).toBe(true)
      expect(filterFns.equals(row, 'status', 'pending')).toBe(false)
      expect(filterFns.equals(row, 'status', 'Active')).toBe(false)
    })

    it('should handle falsy values', () => {
      const row1 = mockRow({ score: 0 })
      const row2 = mockRow({ score: null })

      expect(filterFns.equals(row1, 'score', 0)).toBe(true)
      expect(filterFns.equals(row2, 'score', null)).toBe(true)
    })
  })

  describe('weakEquals', () => {
    it('should check loose equality', () => {
      const row = mockRow({ age: '25' })

      expect(filterFns.weakEquals(row, 'age', 25)).toBe(true)
      expect(filterFns.weakEquals(row, 'age', '25')).toBe(true)
    })
  })

  describe('inNumberRange', () => {
    it('should check if number is in range', () => {
      const row = mockRow({ age: 25 })

      expect(filterFns.inNumberRange(row, 'age', [18, 65])).toBe(true)
      expect(filterFns.inNumberRange(row, 'age', [30, 50])).toBe(false)
    })

    it('should handle edge cases', () => {
      const row = mockRow({ age: 25 })

      expect(filterFns.inNumberRange(row, 'age', [25, 25])).toBe(true)
      expect(filterFns.inNumberRange(row, 'age', [26, 30])).toBe(false)
    })
  })

  describe('between', () => {
    it('should check if value is between two bounds', () => {
      const row1 = mockRow({ name: 'banana' })
      const row2 = mockRow({ name: 'apple' })
      const row3 = mockRow({ name: 'zebra' })

      expect(filterFns.between(row1, 'name', ['apple', 'zebra'])).toBe(true)
      expect(filterFns.between(row2, 'name', ['apple', 'zebra'])).toBe(true)
      expect(filterFns.between(row3, 'name', ['apple', 'zebra'])).toBe(true)
    })
  })
})

describe('getFilterFn', () => {
  it('should return built-in filter function', () => {
    const fn = getFilterFn('includesString')
    expect(fn).toBeDefined()
    expect(fn).toBe(filterFns.includesString)
  })

  it('should return custom filter function', () => {
    const customFn = (row: any, columnId: string, filterValue: any) => true
    const customFns = { custom: customFn }

    const fn = getFilterFn('custom', customFns)
    expect(fn).toBe(customFn)
  })

  it('should return undefined for non-existent function', () => {
    const fn = getFilterFn('nonExistent')
    expect(fn).toBeUndefined()
  })
})
