import React, { useState } from 'react'
import { DataTable } from '@oxog/tablekit/react'

interface User {
  id: number
  name: string
  email: string
  role: string
  status: 'Active' | 'Inactive'
  age: number
}

const columns = [
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    enableSorting: true,
    enableFiltering: true,
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
    enableSorting: true,
    enableFiltering: true,
  },
  {
    id: 'role',
    header: 'Role',
    accessorKey: 'role',
    enableSorting: true,
    enableFiltering: true,
  },
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    enableSorting: true,
    enableFiltering: true,
  },
  {
    id: 'age',
    header: 'Age',
    accessorKey: 'age',
    enableSorting: true,
    enableFiltering: true,
    cell: ({ getValue }: any) => {
      const age = getValue<number>()
      return <span style={{ color: age > 30 ? 'red' : 'green' }}>{age}</span>
    },
  },
]

const data: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active', age: 32 },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active', age: 28 },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive', age: 45 },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Moderator', status: 'Active', age: 35 },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active', age: 22 },
  { id: 6, name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Active', age: 41 },
  { id: 7, name: 'Ethan Hunt', email: 'ethan@example.com', role: 'User', status: 'Inactive', age: 38 },
  { id: 8, name: 'Fiona Green', email: 'fiona@example.com', role: 'Moderator', status: 'Active', age: 29 },
  { id: 9, name: 'George Wilson', email: 'george@example.com', role: 'User', status: 'Active', age: 52 },
  { id: 10, name: 'Hannah Davis', email: 'hannah@example.com', role: 'User', status: 'Active', age: 26 },
]

export default function Example() {
  const [users] = useState<User[]>(data)

  return (
    <div style={{ padding: '20px' }}>
      <h1>TableKit React Example</h1>
      <p>A powerful headless data table built with React</p>

      <DataTable
        data={users}
        columns={columns}
        enableSorting
        enableFiltering
        enablePagination
        enableRowSelection
        enableMultiRowSelection
        enableColumnVisibility
        enableColumnResizing
        enableVirtualization
        estimatedRowHeight={50}
        overscan={5}
        onRowClick={(row) => console.log('Row clicked:', row.original)}
        onSelectionChange={(selection) => console.log('Selection changed:', selection)}
        onSortingChange={(sorting) => console.log('Sorting changed:', sorting)}
        onPaginationChange={(pagination) => console.log('Pagination changed:', pagination)}
      />
    </div>
  )
}
