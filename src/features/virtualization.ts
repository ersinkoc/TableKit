import { VirtualItem, VirtualRowModel, Row } from '../types'

export function calculateVirtualItems<T>(
  rows: Row<T>[],
  scrollTop: number,
  containerHeight: number,
  estimatedRowHeight: number = 40,
  overscan: number = 5
): VirtualItem[] {
  const startIndex = Math.floor(scrollTop / estimatedRowHeight)
  const visibleCount = Math.ceil(containerHeight / estimatedRowHeight)
  const endIndex = startIndex + visibleCount

  const virtualStart = Math.max(0, startIndex - overscan)
  const virtualEnd = Math.min(rows.length, endIndex + overscan)

  const virtualItems: VirtualItem[] = []

  for (let i = virtualStart; i < virtualEnd; i++) {
    const row = rows[i]
    virtualItems.push({
      index: i,
      start: i * estimatedRowHeight,
      end: (i + 1) * estimatedRowHeight,
      size: estimatedRowHeight,
      key: row.id
    })
  }

  return virtualItems
}

export function getTotalSize(
  rowCount: number,
  estimatedRowHeight: number = 40
): number {
  return rowCount * estimatedRowHeight
}

export function scrollToIndex(
  virtualItems: VirtualItem[],
  index: number,
  container: HTMLElement,
  options?: {
    align?: 'start' | 'center' | 'end'
  }
): void {
  const item = virtualItems.find(v => v.index === index)
  if (!item) return

  const { align = 'start' } = options || {}

  let offset = item.start

  if (align === 'center') {
    offset = item.start - (container.clientHeight / 2) + (item.size / 2)
  } else if (align === 'end') {
    offset = item.start - container.clientHeight + item.size
  }

  container.scrollTop = Math.max(0, offset)
}

export function scrollToOffset(
  offset: number,
  container: HTMLElement
): void {
  container.scrollTop = Math.max(0, offset)
}
