import React from 'react'
import { useTable } from '../hooks/useTable'

export function TableColumnVisibility() {
  const { columnVisibility, setColumnVisibility } = useTable()

  const handleToggle = (columnId: string) => {
    setColumnVisibility({
      ...columnVisibility,
      [columnId]: !columnVisibility[columnId]
    })
  }

  return (
    <div className="column-visibility">
      <label>
        <input
          type="checkbox"
          checked={columnVisibility['name']}
          onChange={() => handleToggle('name')}
        />
        Name
      </label>
      <label>
        <input
          type="checkbox"
          checked={columnVisibility['email']}
          onChange={() => handleToggle('email')}
        />
        Email
      </label>
    </div>
  )
}
