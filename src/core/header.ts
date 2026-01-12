import { Header as IHeader, HeaderContext, HeaderGroup, RowData } from '../types'
import { Column } from './column'

export class Header<T extends RowData> implements IHeader<T> {
  public id: string
  public index: number
  public depth: number
  public column: Column<T>
  public headerGroup: HeaderGroup<T>
  public subHeaders: Header<T>[] = []
  public colSpan: number = 1
  public rowSpan: number = 1
  public isPlaceholder: boolean = false
  public placeholderId?: string

  private table: any
  public ref?: (el: HTMLElement | null) => void

  constructor(
    table: any,
    id: string,
    index: number,
    depth: number,
    column: Column<T>,
    headerGroup: HeaderGroup<T>
  ) {
    this.table = table
    this.id = id
    this.index = index
    this.depth = depth
    this.column = column
    this.headerGroup = headerGroup

    this.calculateSpan()
  }

  getContext(): HeaderContext<T> {
    return {
      table: this.table,
      header: this,
      column: this.column
    }
  }

  renderHeader(): string | HTMLElement {
    const headerDef = this.column.columnDef.header

    if (typeof headerDef === 'string') {
      return headerDef
    }

    if (typeof headerDef === 'function') {
      const context = this.getContext()
      return headerDef(context)
    }

    return this.column.id
  }

  getSize(): number {
    return this.column.getSize()
  }

  getStart(position: 'left' | 'center' | 'right' = 'left'): number {
    return this.column.getStart(position)
  }

  getLeafHeaders(): Header<T>[] {
    if (this.subHeaders.length === 0) {
      return [this]
    }

    return this.subHeaders.flatMap(header => header.getLeafHeaders())
  }

  getResizeHandler(): (event: unknown) => void {
    return (event: unknown) => {
      if (!this.column.getCanResize()) return

      const mouseEvent = event as MouseEvent
      const touchEvent = event as TouchEvent

      const state = this.table.getState()
      const startOffset = mouseEvent.clientX ?? (touchEvent.touches?.[0]?.clientX ?? 0)

      const newSizingInfo = {
        ...state.columnSizingInfo,
        startOffset,
        startSize: this.getSize(),
        deltaOffset: 0,
        deltaPercentage: 0,
        isResizingColumn: this.column.id,
        columnSizingStart: Object.entries(state.columnSizing)
      }

      this.table.setColumnSizingInfo(newSizingInfo)

      const handleMouseMove = (e: MouseEvent) => {
        const delta = e.clientX - startOffset
        const newSize = (newSizingInfo.startSize ?? 0) + delta

        this.table.setColumnSizing({
          ...state.columnSizing,
          [this.column.id]: newSize
        })

        this.table.setColumnSizingInfo({
          ...newSizingInfo,
          deltaOffset: delta,
          deltaPercentage: (delta / (newSizingInfo.startSize ?? 1)) * 100
        })
      }

      const handleMouseUp = () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('touchmove', handleTouchMove as any)
        document.removeEventListener('touchend', handleTouchEnd as any)
      }

      const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault()
        const touch = e.touches[0]
        const delta = touch.clientX - startOffset
        const newSize = (newSizingInfo.startSize ?? 0) + delta

        this.table.setColumnSizing({
          ...state.columnSizing,
          [this.column.id]: newSize
        })
      }

      const handleTouchEnd = () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('touchmove', handleTouchMove as any)
        document.removeEventListener('touchend', handleTouchEnd as any)
      }

      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      document.addEventListener('touchmove', handleTouchMove, { passive: false })
      document.addEventListener('touchend', handleTouchEnd)
    }
  }

  private calculateSpan(): void {
    if (this.column.columns.length === 0) {
      this.colSpan = 1
      this.rowSpan = this.getTotalDepth() - this.depth
    } else {
      this.colSpan = this.column.columns.reduce((sum, col) => {
        const leafCount = col.getLeafColumns().length
        return sum + leafCount
      }, 0)

      this.subHeaders = this.buildSubHeaders()
    }
  }

  private getTotalDepth(): number {
    const rootColumns = this.table.getAllLeafColumns()
    let maxDepth = 1

    const traverse = (columns: Column<T>[], currentDepth: number) => {
      for (const column of columns) {
        if (column.columns.length > 0) {
          maxDepth = Math.max(maxDepth, currentDepth + 1)
          traverse(column.columns, currentDepth + 1)
        }
      }
    }

    traverse(rootColumns, 0)
    return maxDepth
  }

  private buildSubHeaders(): Header<T>[] {
    const headers: Header<T>[] = []

    const build = (columns: Column<T>[], depth: number, index: number): number => {
      let currentIndex = index

      for (const column of columns) {
        const header = new Header(
          this.table,
          `${this.id}_${column.id}`,
          currentIndex,
          depth,
          column,
          this.headerGroup
        )

        headers.push(header)

        if (column.columns.length > 0) {
          currentIndex = build(column.columns, depth + 1, currentIndex)
        }

        currentIndex++
      }

      return currentIndex
    }

    build(this.column.columns, this.depth + 1, this.index)

    return headers
  }
}
