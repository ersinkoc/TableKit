import { Row, Column, ExportOptions, RowData } from '../types'

export function exportToCSV<T extends RowData>(
  rows: Row<T>[],
  columns: Column<T>[],
  options?: ExportOptions
): string {
  const {
    columns: selectedColumns,
    includeHeaders = true,
    delimiter = ',',
    transform
  } = options || {}

  const exportColumns = selectedColumns
    ? columns.filter(col => selectedColumns.includes(col.id))
    : columns.filter(col => col.getIsVisible())

  const headers = exportColumns.map(col => {
    const headerDef = col.columnDef.header
    return typeof headerDef === 'string' ? headerDef : col.id
  })

  const lines: string[] = []

  if (includeHeaders) {
    lines.push(headers.map(escapeCSVValue).join(delimiter))
  }

  for (const row of rows) {
    const values = exportColumns.map(col => {
      const value = row.getValue(col.id)

      if (transform) {
        const transformed = transform(value, col.id)
        return escapeCSVValue(transformed)
      }

      return escapeCSVValue(value)
    })

    lines.push(values.join(delimiter))
  }

  return lines.join('\n')
}

export function exportToJSON<T extends RowData>(
  rows: Row<T>[],
  options?: ExportOptions
): string {
  const {
    columns: selectedColumns,
    transform
  } = options || {}

  const data = rows.map(row => {
    const rowData: any = {}

    for (const [key, value] of Object.entries(row.original)) {
      if (!selectedColumns || selectedColumns.includes(key)) {
        rowData[key] = transform ? transform(value, key) : value
      }
    }

    return rowData
  })

  return JSON.stringify(data, null, 2)
}

export function downloadCSV(csv: string, filename: string = 'data.csv'): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
}

export function downloadJSON(json: string, filename: string = 'data.json'): void {
  const blob = new Blob([json], { type: 'application/json;charset=utf-8;' })
  const link = document.createElement('a')

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
}

function escapeCSVValue(value: any): string {
  if (value === null || value === undefined) {
    return ''
  }

  let str = String(value)

  if (str.includes('"') || str.includes(',') || str.includes('\n') || str.includes('\r')) {
    str = '"' + str.replace(/"/g, '""') + '"'
  }

  return str
}
