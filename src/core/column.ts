import {
  Column as IColumn,
  ColumnDef,
  SortingStateArray,
  ColumnFilter,
  FilterFn,
  SortingFn,
  HeaderGroup,
  ColumnSizingState
} from '../types'
import { getSortingFn } from '../utils/sort-fns'
import { getFilterFn } from '../utils/filter-fns'

export class Column<T> implements IColumn<T> {
  public id: string
  public depth: number
  public columnDef: ColumnDef<T>
  public columns: Column<T>[] = []
  public parent?: Column<T>

  private table: any // Will be set by Table class
  private stateManager: any // Will be set by Table class

  constructor(
    table: any,
    stateManager: any,
    id: string,
    depth: number,
    columnDef: ColumnDef<T>,
    parent?: Column<T>
  ) {
    this.table = table
    this.stateManager = stateManager
    this.id = id
    this.depth = depth
    this.columnDef = columnDef
    this.parent = parent
  }

  getSize(): number {
    const state = this.stateManager.getState()
    const columnSizing = state.columnSizing
    const columnDef = this.columnDef

    return columnSizing[this.id] ?? columnDef.size ?? 150
  }

  getStart(position: 'left' | 'center' | 'right' = 'left'): number {
    const state = this.stateManager.getState()
    const visibleColumns = this.table.getVisibleFlatColumns()
    const columnSizing = state.columnSizing
    const columnPinning = state.columnPinning

    let start = 0

    // Calculate position based on pinning
    if (position === 'left' || position === 'center') {
      if (columnPinning.left) {
        for (const columnId of columnPinning.left) {
          if (columnId === this.id) break
          const col = visibleColumns.find(c => c.id === columnId)
          if (col) start += col.getSize()
        }
      }
    }

    return start
  }

  getCanResize(): boolean {
    return this.columnDef.enableResizing !== false
  }

  getIsResizing(): boolean {
    const state = this.stateManager.getState()
    return state.columnSizingInfo.isResizingColumn === this.id
  }

  resetSize(): void {
    const state = this.stateManager.getState()
    const newColumnSizing = { ...state.columnSizing }
    delete newColumnSizing[this.id]
    this.stateManager.setState({ columnSizing: newColumnSizing })
  }

  getIsVisible(): boolean {
    const state = this.stateManager.getState()
    const columnVisibility = state.columnVisibility

    if (columnVisibility[this.id] !== undefined) {
      return columnVisibility[this.id]
    }

    return true
  }

  getCanHide(): boolean {
    return this.columnDef.enableHiding !== false
  }

  toggleVisibility(value?: boolean): void {
    const state = this.stateManager.getState()
    const columnVisibility = state.columnVisibility
    const newVisibility = {
      ...columnVisibility,
      [this.id]: value ?? !this.getIsVisible()
    }
    this.stateManager.setState({ columnVisibility: newVisibility })
  }

  getIsSorted(): false | 'asc' | 'desc' {
    const state = this.stateManager.getState()
    const sorting = state.sorting
    const columnSorting = sorting.find(s => s.id === this.id)

    if (!columnSorting) return false

    return columnSorting.desc ? 'desc' : 'asc'
  }

  getCanSort(): boolean {
    return this.columnDef.enableSorting !== false && !this.columns.length
  }

  getNextSortingOrder(): false | 'asc' | 'desc' {
    const current = this.getIsSorted()

    if (!current) {
      const state = this.stateManager.getState()
      return state.sortDescFirst ? 'desc' : 'asc'
    }

    if (current === 'asc') return 'desc'
    if (current === 'desc') return false

    return 'asc'
  }

  toggleSorting(desc?: boolean, isMulti?: boolean): void {
    const state = this.stateManager.getState()
    const currentSorting = state.sorting
    const current = currentSorting.find(s => s.id === this.id)

    let newSorting: SortingStateArray

    if (!current) {
      // Add new sort
      const nextOrder = this.getNextSortingOrder()
      if (nextOrder) {
        newSorting = [...currentSorting, { id: this.id, desc: desc ?? (nextOrder === 'desc') }]
      } else {
        newSorting = currentSorting
      }
    } else {
      // Update existing sort
      const nextOrder = this.getNextSortingOrder()
      if (nextOrder === false) {
        // Remove sort
        newSorting = currentSorting.filter(s => s.id !== this.id)
      } else {
        // Update sort
        newSorting = currentSorting.map(s =>
          s.id === this.id ? { ...s, desc: desc ?? (nextOrder === 'desc') } : s
        )
      }
    }

    this.stateManager.setState({ sorting: newSorting })
  }

  clearSorting(): void {
    const state = this.stateManager.getState()
    const newSorting = state.sorting.filter(s => s.id !== this.id)
    this.stateManager.setState({ sorting: newSorting })
  }

  getToggleSortingHandler(): (event: unknown) => void {
    return (event: unknown) => {
      if (!this.getCanSort()) return

      const isMulti = (event as any)?.shiftKey || (event as any)?.metaKey || (event as any)?.ctrlKey
      this.toggleSorting(undefined, isMulti)
    }
  }

  getSortIndex(): number {
    const state = this.stateManager.getState()
    const sorting = state.sorting
    return sorting.findIndex(s => s.id === this.id)
  }

  getAutoSortingFn(): SortingFn<T> | undefined {
    if (this.columnDef.sortingFn && typeof this.columnDef.sortingFn === 'string') {
      return getSortingFn(this.columnDef.sortingFn, this.table.options?.sortingFns)
    }
    return undefined
  }

  getAutoSortDir(): 'asc' | 'desc' {
    return this.columnDef.sortDescFirst ? 'desc' : 'asc'
  }

  getCanFilter(): boolean {
    return this.columnDef.enableFiltering !== false && !this.columns.length
  }

  getCanGlobalFilter(): boolean {
    return this.columnDef.enableGlobalFilter !== false
  }

  getFilterValue(): any {
    const state = this.stateManager.getState()
    const columnFilters = state.columnFilters
    const filter = columnFilters.find(f => f.id === this.id)
    return filter?.value
  }

  setFilterValue(value: any): void {
    const state = this.stateManager.getState()
    const columnFilters = state.columnFilters
    const existingFilter = columnFilters.find(f => f.id === this.id)

    let newFilters: ColumnFilter[]

    if (value === undefined || value === null || value === '') {
      newFilters = columnFilters.filter(f => f.id !== this.id)
    } else if (existingFilter) {
      newFilters = columnFilters.map(f => f.id === this.id ? { ...f, value } : f)
    } else {
      newFilters = [...columnFilters, { id: this.id, value }]
    }

    this.stateManager.setState({ columnFilters: newFilters })
  }

  getFilterFn(): FilterFn<T> | undefined {
    if (this.columnDef.filterFn && typeof this.columnDef.filterFn === 'string') {
      return getFilterFn(this.columnDef.filterFn, this.table.options?.filterFns)
    }
    return undefined
  }

  getFilterIndex(): number {
    const state = this.stateManager.getState()
    const columnFilters = state.columnFilters
    return columnFilters.findIndex(f => f.id === this.id)
  }

  getIsPinned(): false | 'left' | 'right' {
    const state = this.stateManager.getState()
    const columnPinning = state.columnPinning

    if (columnPinning.left?.includes(this.id)) return 'left'
    if (columnPinning.right?.includes(this.id)) return 'right'

    return false
  }

  getCanPin(): boolean {
    return this.columnDef.enablePinning !== false
  }

  pin(position: 'left' | 'right' | false): void {
    const state = this.stateManager.getState()
    const columnPinning = state.columnPinning
    const currentPinned = this.getIsPinned()

    // Remove from current position
    const newPinning = {
      left: columnPinning.left?.filter(id => id !== this.id) ?? [],
      right: columnPinning.right?.filter(id => id !== this.id) ?? []
    }

    // Add to new position
    if (position === 'left') {
      newPinning.left = [...newPinning.left, this.id]
    } else if (position === 'right') {
      newPinning.right = [...newPinning.right, this.id]
    }

    this.stateManager.setState({ columnPinning: newPinning })
  }

  getLeafColumns(): Column<T>[] {
    if (this.columns.length === 0) {
      return [this]
    }

    return this.columns.flatMap(col => col.getLeafColumns())
  }

  getFlatColumns(): Column<T>[] {
    const columns = [this]

    for (const child of this.columns) {
      columns.push(...child.getFlatColumns())
    }

    return columns
  }
}
