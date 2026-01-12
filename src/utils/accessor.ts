import { DeepKeys, AccessorFn, RowData } from '../types'

export function getValueByKey(obj: any, key: string): any {
  if (!key) return undefined

  const keys = key.split('.')
  let result = obj

  for (const k of keys) {
    if (result == null) return undefined
    result = result[k]
  }

  return result
}

export function getValueByAccessor<T extends RowData>(
  row: T,
  accessorKey?: string,
  accessorFn?: AccessorFn<T>
): any {
  if (accessorFn) {
    return accessorFn(row)
  }

  if (accessorKey) {
    return getValueByKey(row, accessorKey)
  }

  return undefined
}

export function createAccessor<T extends RowData>(
  accessorKey?: DeepKeys<T> | (keyof T & string),
  accessorFn?: AccessorFn<T>
): AccessorFn<T> {
  if (accessorFn) {
    return accessorFn
  }

  if (accessorKey) {
    return (row: T) => getValueByKey(row, String(accessorKey))
  }

  return () => undefined
}

export function compareValues(a: any, b: any): number {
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
