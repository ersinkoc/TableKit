import { SortingFn, Row } from '../types'
import { compareValues } from './accessor'

export const sortingFns = {
  alphanumeric: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    const aStr = String(a).toLowerCase()
    const bStr = String(b).toLowerCase()

    return aStr.localeCompare(bStr, undefined, { numeric: true })
  },

  alphanumericCaseSensitive: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    const aStr = String(a)
    const bStr = String(b)

    return aStr.localeCompare(bStr, undefined, { numeric: true })
  },

  text: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    const aStr = String(a).toLowerCase()
    const bStr = String(b).toLowerCase()

    return aStr.localeCompare(bStr)
  },

  textCaseSensitive: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    const aStr = String(a)
    const bStr = String(b)

    return aStr.localeCompare(bStr)
  },

  datetime: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    const aDate = a instanceof Date ? a.getTime() : new Date(a).getTime()
    const bDate = b instanceof Date ? b.getTime() : new Date(b).getTime()

    return aDate - bDate
  },

  basic: <T>(
    rowA: Row<T>,
    rowB: Row<T>,
    columnId: string
  ): number => {
    const a = rowA.getValue(columnId)
    const b = rowB.getValue(columnId)

    if (a === undefined && b === undefined) return 0
    if (a === undefined) return 1
    if (b === undefined) return -1

    return compareValues(a, b)
  }
}

export type SortingFnName = keyof typeof sortingFns

export function getSortingFn<T>(
  name: string,
  customFns?: Record<string, SortingFn<T>>
): SortingFn<T> | undefined {
  if (customFns && name in customFns) {
    return customFns[name]
  }

  if (name in sortingFns) {
    return sortingFns[name as keyof typeof sortingFns] as SortingFn<T>
  }

  return undefined
}

export function detectAutoSortingFn<T>(columnId: string): SortingFn<T> | undefined {
  return sortingFns.alphanumeric as SortingFn<T>
}
