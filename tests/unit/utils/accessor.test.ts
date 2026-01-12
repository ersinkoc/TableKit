import { describe, it, expect } from 'vitest'
import { getValueByKey, getValueByAccessor, createAccessor, compareValues } from '../../../src/utils/accessor'

interface TestData {
  name: string
  email: string
  address: {
    street: string
    city: string
    country: string
  }
  tags: string[]
  metadata?: {
    created: Date
  }
}

describe('getValueByKey', () => {
  it('should get value by simple key', () => {
    const data = { name: 'John', age: 30 }
    expect(getValueByKey(data, 'name')).toBe('John')
    expect(getValueByKey(data, 'age')).toBe(30)
  })

  it('should get value by nested key', () => {
    const data: TestData = {
      name: 'John',
      email: 'john@example.com',
      address: {
        street: '123 Main St',
        city: 'New York',
        country: 'USA'
      },
      tags: ['tag1', 'tag2']
    }

    expect(getValueByKey(data, 'address.city')).toBe('New York')
    expect(getValueByKey(data, 'address.country')).toBe('USA')
    expect(getValueByKey(data, 'tags')).toEqual(['tag1', 'tag2'])
  })

  it('should return undefined for non-existent keys', () => {
    const data = { name: 'John' }
    expect(getValueByKey(data, 'nonExistent')).toBeUndefined()
    expect(getValueByKey(data, 'name.nonExistent')).toBeUndefined()
  })

  it('should handle empty key', () => {
    const data = { name: 'John' }
    expect(getValueByKey(data, '')).toBeUndefined()
  })
})

describe('getValueByAccessor', () => {
  const data: TestData = {
    name: 'John',
    email: 'john@example.com',
    address: {
      street: '123 Main St',
      city: 'New York',
      country: 'USA'
    },
    tags: ['tag1', 'tag2'],
    metadata: {
      created: new Date('2025-01-01')
    }
  }

  it('should use accessor function if provided', () => {
    const accessorFn = (row: TestData) => row.email
    expect(getValueByAccessor(data, 'name', accessorFn)).toBe('john@example.com')
  })

  it('should use accessor key if no function provided', () => {
    expect(getValueByAccessor(data, 'email')).toBe('john@example.com')
    expect(getValueByAccessor(data, 'address.city')).toBe('New York')
  })

  it('should return undefined if neither accessor key nor function provided', () => {
    expect(getValueByAccessor(data)).toBeUndefined()
  })
})

describe('createAccessor', () => {
  const data: TestData = {
    name: 'John',
    email: 'john@example.com',
    address: {
      street: '123 Main St',
      city: 'New York',
      country: 'USA'
    },
    tags: ['tag1', 'tag2']
  }

  it('should create accessor from function', () => {
    const accessorFn = (row: TestData) => row.email
    const accessor = createAccessor(undefined, accessorFn)
    expect(accessor(data)).toBe('john@example.com')
  })

  it('should create accessor from key', () => {
    const accessor = createAccessor('email')
    expect(accessor(data)).toBe('john@example.com')
  })

  it('should create accessor from nested key', () => {
    const accessor = createAccessor('address.city')
    expect(accessor(data)).toBe('New York')
  })

  it('should return undefined accessor if no key or function', () => {
    const accessor = createAccessor()
    expect(accessor(data)).toBeUndefined()
  })
})

describe('compareValues', () => {
  it('should compare numbers', () => {
    expect(compareValues(1, 2)).toBeLessThan(0)
    expect(compareValues(2, 1)).toBeGreaterThan(0)
    expect(compareValues(1, 1)).toBe(0)
  })

  it('should compare strings', () => {
    expect(compareValues('a', 'b')).toBeLessThan(0)
    expect(compareValues('b', 'a')).toBeGreaterThan(0)
    expect(compareValues('a', 'a')).toBe(0)
  })

  it('should compare dates', () => {
    const date1 = new Date('2025-01-01')
    const date2 = new Date('2025-01-02')

    expect(compareValues(date1, date2)).toBeLessThan(0)
    expect(compareValues(date2, date1)).toBeGreaterThan(0)
    expect(compareValues(date1, date1)).toBe(0)
  })

  it('should handle undefined values', () => {
    expect(compareValues(undefined, 1)).toBe(-1)
    expect(compareValues(1, undefined)).toBe(1)
    expect(compareValues(undefined, undefined)).toBe(0)
  })

  it('should handle null values', () => {
    expect(compareValues(null, 1)).toBe(-1)
    expect(compareValues(1, null)).toBe(1)
    expect(compareValues(null, null)).toBe(0)
  })

  it('should handle mixed types', () => {
    expect(compareValues(1, '2')).toBeLessThan(0)
    expect(compareValues('2', 1)).toBeGreaterThan(0)
  })
})
