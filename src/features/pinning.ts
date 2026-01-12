import { ColumnPinningState, ColumnPinningState as PinningState, Column } from '../types'

export function pinColumn<T>(
  columnId: string,
  position: 'left' | 'right' | false,
  currentPinning: PinningState
): PinningState {
  const newPinning: PinningState = {
    left: currentPinning.left?.filter(id => id !== columnId) ?? [],
    right: currentPinning.right?.filter(id => id !== columnId) ?? []
  }

  if (position === 'left') {
    newPinning.left = [...newPinning.left, columnId]
  } else if (position === 'right') {
    newPinning.right = [...newPinning.right, columnId]
  }

  return newPinning
}

export function areSomeColumnsPinned(
  pinning: PinningState,
  position?: 'left' | 'right'
): boolean {
  if (position === 'left') {
    return (pinning.left?.length ?? 0) > 0
  }

  if (position === 'right') {
    return (pinning.right?.length ?? 0) > 0
  }

  return (pinning.left?.length ?? 0) > 0 || (pinning.right?.length ?? 0) > 0
}
