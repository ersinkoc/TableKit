import {
  TableState,
  SortingStateArray,
  ColumnFiltersState,
  PaginationState,
  RowSelectionState,
  ExpandedState,
  ColumnVisibilityState,
  ColumnOrderState,
  ColumnSizingState,
  ColumnSizingInfoState,
  ColumnPinningState,
  RowData
} from '../types'

export function createInitialState<T extends RowData>(): TableState<T> {
  return {
    sorting: [],
    columnFilters: [],
    globalFilter: '',
    pagination: {
      pageIndex: 0,
      pageSize: 10
    },
    rowSelection: {},
    expanded: {},
    columnVisibility: {},
    columnOrder: [],
    columnSizing: {},
    columnSizingInfo: {
      startOffset: null,
      startSize: null,
      deltaOffset: null,
      deltaPercentage: null,
      isResizingColumn: false,
      columnSizingStart: []
    },
    columnPinning: {
      left: [],
      right: []
    }
  }
}

export type StateUpdater<T extends RowData> = Partial<TableState<T>> | ((prev: TableState<T>) => Partial<TableState<T>>)

export function createStateManager<T extends RowData>(initialState: TableState<T>) {
  let state = initialState
  const subscribers = new Set<(state: TableState<T>) => void>()

  const getState = (): TableState<T> => {
    return state
  }

  const setState = (updater: StateUpdater<T>): void => {
    const prevState = state
    const nextPartial = typeof updater === 'function'
      ? (updater as (prev: TableState<T>) => Partial<TableState<T>>)(prevState)
      : updater

    state = {
      ...state,
      ...nextPartial
    }

    // Notify all subscribers
    subscribers.forEach(callback => {
      callback(state)
    })
  }

  const subscribe = (callback: (state: TableState<T>) => void): (() => void) => {
    subscribers.add(callback)

    // Return unsubscribe function
    return () => {
      subscribers.delete(callback)
    }
  }

  const reset = (): void => {
    state = createInitialState<T>()
    subscribers.forEach(callback => {
      callback(state)
    })
  }

  return {
    getState,
    setState,
    subscribe,
    reset
  }
}

export type StateManager<T extends RowData> = ReturnType<typeof createStateManager<T>>
