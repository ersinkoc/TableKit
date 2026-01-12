import React from 'react'
import { useTable } from '../hooks/useTable'
import { TableHeader } from './TableHeader'
import { TableBody } from './TableBody'
import { TableFooter } from './TableFooter'
import { HeaderGroup, FooterGroup, RowData } from '../../../types'

export function Table<T extends RowData>() {
  const {
    getTableProps,
    headerGroups,
    footerGroups
  } = useTable<T>()

  const tableProps = getTableProps()

  return (
    <table {...tableProps}>
      {headerGroups.map((headerGroup: HeaderGroup<T>) => (
        <TableHeader key={headerGroup.id} headerGroup={headerGroup} />
      ))}
      <TableBody />
      {footerGroups.length > 0 && (
        <TableFooter>
          {footerGroups.map((footerGroup: FooterGroup<T>) => (
            <tr key={footerGroup.id}>
              {footerGroup.headers.map((header) => (
                <td key={header.id}>
                  {String(header.renderHeader())}
                </td>
              ))}
            </tr>
          ))}
        </TableFooter>
      )}
    </table>
  )
}
