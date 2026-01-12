import { RowProps, Row } from '../types'

export function getRowProps<T extends Record<string, any>>(row: Row<T>): RowProps {
  const props: RowProps = {
    ref: (el: HTMLElement | null) => {
      // Handle ref
    },
    role: 'row',
    'aria-rowindex': row.index + 1,
    'data-row-id': row.id
  }

  if (row.getIsSelected()) {
    props['aria-selected'] = true
    props['data-selected'] = ''
  }

  if (row.getIsExpanded()) {
    props['aria-expanded'] = true
    props['data-expanded'] = ''
  }

  if (row.getCanSelect()) {
    props.tabIndex = 0
  }

  return props
}
