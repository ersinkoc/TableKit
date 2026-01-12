import { Cell as ICell, CellContext, RowData } from '../types'
import { Row } from './row'
import { Column } from './column'

export class Cell<T extends RowData> implements ICell<T> {
  public id: string
  public row: Row<T>
  public column: Column<T>

  private table: any

  constructor(table: any, row: Row<T>, column: Column<T>) {
    this.table = table
    this.row = row
    this.column = column
    this.id = `${row.id}_${column.id}`
  }

  getValue<V = any>(): V {
    return this.row.getValue(this.column.id)
  }

  renderValue(): any {
    const value = this.getValue()

    if (value === null || value === undefined) {
      return ''
    }

    if (value instanceof Date) {
      return value.toLocaleDateString()
    }

    if (Array.isArray(value)) {
      return value.join(', ')
    }

    return String(value)
  }

  renderCell(): string | HTMLElement {
    if (this.column.columnDef.cell) {
      const context = this.getContext()
      return this.column.columnDef.cell(context)
    }

    return this.renderValue()
  }

  getContext(): CellContext<T> {
    return {
      table: this.table,
      column: this.column,
      row: this.row,
      cell: this,
      getValue: <V = any>() => this.getValue<V>(),
      renderValue: () => this.renderValue()
    }
  }
}
