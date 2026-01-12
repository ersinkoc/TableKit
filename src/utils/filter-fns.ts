import { FilterFn, Row } from '../types'

export const filterFns = {
  includesString: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue) return true

    const cellValue = row.getValue(columnId)
    if (cellValue === undefined || cellValue === null) return false

    const valueStr = String(cellValue).toLowerCase()
    const filterStr = String(filterValue).toLowerCase()

    return valueStr.includes(filterStr)
  },

  includesStringSensitive: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue) return true

    const cellValue = row.getValue(columnId)
    if (cellValue === undefined || cellValue === null) return false

    const valueStr = String(cellValue)
    const filterStr = String(filterValue)

    return valueStr.includes(filterStr)
  },

  equalsString: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue) return true

    const cellValue = row.getValue(columnId)
    if (cellValue === undefined || cellValue === null) return false

    const valueStr = String(cellValue).toLowerCase()
    const filterStr = String(filterValue).toLowerCase()

    return valueStr === filterStr
  },

  equalsStringSensitive: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue) return true

    const cellValue = row.getValue(columnId)
    if (cellValue === undefined || cellValue === null) return false

    const valueStr = String(cellValue)
    const filterStr = String(filterValue)

    return valueStr === filterStr
  },

  arrIncludes: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue) return true

    const cellValue = row.getValue(columnId)

    if (!Array.isArray(cellValue)) return false

    return cellValue.includes(filterValue)
  },

  arrIncludesAll: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any[]
  ): boolean => {
    if (!filterValue || filterValue.length === 0) return true

    const cellValue = row.getValue(columnId)

    if (!Array.isArray(cellValue)) return false

    return filterValue.every(value => cellValue.includes(value))
  },

  arrIncludesSome: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any[]
  ): boolean => {
    if (!filterValue || filterValue.length === 0) return true

    const cellValue = row.getValue(columnId)

    if (!Array.isArray(cellValue)) return false

    return filterValue.some(value => cellValue.includes(value))
  },

  equals: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue && filterValue !== 0) return true

    const cellValue = row.getValue(columnId)

    return cellValue === filterValue
  },

  weakEquals: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: any
  ): boolean => {
    if (!filterValue && filterValue !== 0) return true

    const cellValue = row.getValue(columnId)

    // eslint-disable-next-line eqeqeq
    return cellValue == filterValue
  },

  inNumberRange: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: [number, number]
  ): boolean => {
    if (!filterValue) return true

    const [min, max] = filterValue
    const cellValue = row.getValue(columnId)

    if (cellValue === undefined || cellValue === null) return false

    const numValue = Number(cellValue)

    if (Number.isNaN(numValue)) return false

    return numValue >= min && numValue <= max
  },

  between: <T>(
    row: Row<T>,
    columnId: string,
    filterValue: [any, any]
  ): boolean => {
    if (!filterValue) return true

    const [min, max] = filterValue
    const cellValue = row.getValue(columnId)

    if (cellValue === undefined || cellValue === null) return false

    const compareMin = compareValues(cellValue, min)
    const compareMax = compareValues(cellValue, max)

    return compareMin >= 0 && compareMax <= 0
  }
}

export type FilterFnName = keyof typeof filterFns

export function getFilterFn<T>(
  name: string,
  customFns?: Record<string, FilterFn<T>>
): FilterFn<T> | undefined {
  if (customFns && name in customFns) {
    return customFns[name]
  }

  if (name in filterFns) {
    return filterFns[name as keyof typeof filterFns] as FilterFn<T>
  }

  return undefined
}

function compareValues(a: any, b: any): number {
  if (a === b) return 0
  if (a === undefined) return -1
  if (b === undefined) return 1
  if (a === null) return -1
  if (b === null) return 1

  if (typeof a === 'number' && typeof b === 'number') {
    return a - b
  }

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime()
  }

  const aStr = String(a)
  const bStr = String(b)

  return aStr.localeCompare(bStr, undefined, { numeric: true, sensitivity: 'base' })
}
