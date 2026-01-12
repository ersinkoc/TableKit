import { Row as IRow, RowData } from '../types'
import { Column } from './column'
import { Cell } from './cell'
import { createAccessor, getValueByAccessor } from '../utils/accessor'
import { AccessorFn } from '../types'

export class Row<T extends RowData> implements IRow<T> {
  public id: string
  public index: number
  public original: T
  public depth: number
  public parentId?: string
  public subRows: Row<T>[] = []
  public parent?: Row<T>

  private table: any
  private column: Column<T>
  private cells: Cell<T>[] = []
  private accessorFns: Map<string, AccessorFn<T>> = new Map()

  constructor(
    table: any,
    column: Column<T>,
    id: string,
    index: number,
    original: T,
    depth: number = 0,
    parentId?: string,
    parent?: Row<T>
  ) {
    this.table = table
    this.column = column
    this.id = id
    this.index = index
    this.original = original
    this.depth = depth
    this.parentId = parentId
    this.parent = parent

    this.buildCells()
  }

  getValue<K extends keyof T>(columnId: K): T[K]
  getValue(columnId: string): any
  getValue(columnId: any): any {
    if (typeof columnId === 'number') {
      throw new Error('Column ID must be a string, not a number')
    }

    const accessorFn = this.accessorFns.get(columnId)
    return accessorFn ? accessorFn(this.original) : undefined
  }

  getVisibleCells(): Cell<T>[] {
    return this.cells.filter(cell => cell.column.getIsVisible())
  }

  getAllCells(): Cell<T>[] {
    return [...this.cells]
  }

  getIsSelected(): boolean {
    const state = this.table.getState()
    return !!state.rowSelection[this.id]
  }

  getCanSelect(): boolean {
    if (typeof this.table.options?.enableRowSelection === 'function') {
      return this.table.options.enableRowSelection(this.original)
    }
    return this.table.options?.enableRowSelection !== false
  }

  getCanMultiSelect(): boolean {
    return this.table.options?.enableMultiRowSelection !== false
  }

  toggleSelected(value?: boolean): void {
    const newValue = value ?? !this.getIsSelected()
    this.table.toggleRowSelected(this.id, newValue)
  }

  getIsExpanded(): boolean {
    const state = this.table.getState()
    const expanded = state.expanded

    if (expanded === true) return true

    return !!expanded[this.id]
  }

  getCanExpand(): boolean {
    return this.subRows.length > 0 && this.table.options?.enableExpanding !== false
  }

  toggleExpanded(value?: boolean): void {
    const newValue = value ?? !this.getIsExpanded()
    this.table.toggleRowExpanded(this.id, newValue)
  }

  getIsAllParentsExpanded(): boolean {
    if (!this.parentId) return true

    const parentRow = this.table.getRow(this.parentId)
    if (!parentRow) return false

    return parentRow.getIsExpanded() && parentRow.getIsAllParentsExpanded()
  }

  getLeafRows(): Row<T>[] {
    if (this.subRows.length === 0) {
      return [this]
    }

    return this.subRows.flatMap(subRow => subRow.getLeafRows())
  }

  getParentRow(): Row<T> | undefined {
    if (!this.parentId) return undefined
    return this.table.getRow(this.parentId)
  }

  getParentRows(): Row<T>[] {
    const parents: Row<T>[] = []
    let current = this.parent

    while (current) {
      parents.unshift(current)
      current = current.parent
    }

    return parents
  }

  private buildCells(): void {
    this.cells = []

    const visibleColumns = this.table.getVisibleFlatColumns()

    for (const column of visibleColumns) {
      const cell = new Cell(this.table, this, column)
      this.cells.push(cell)
    }
  }

  private setupAccessors(): void {
    this.accessorFns.clear()

    const columns = this.table.getAllFlatColumns()

    for (const column of columns) {
      const accessorFn = createAccessor(
        column.columnDef.accessorKey,
        column.columnDef.accessorFn
      )
      this.accessorFns.set(column.id, accessorFn)
    }
  }
}

export function createRow<T extends RowData>(
  table: any,
  column: Column<T>,
  id: string,
  index: number,
  original: T,
  depth: number = 0,
  parentId?: string,
  parent?: Row<T>
): Row<T> {
  return new Row(table, column, id, index, original, depth, parentId, parent)
}
