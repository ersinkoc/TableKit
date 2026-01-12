export type EventCallback<T = any> = (data: T) => void

export class EventEmitter<T = any> {
  private events: Map<string, Set<EventCallback<T>>> = new Map()

  on(event: string, callback: EventCallback<T>): () => void {
    if (!this.events.has(event)) {
      this.events.set(event, new Set())
    }

    this.events.get(event)!.add(callback)

    return () => {
      const callbacks = this.events.get(event)
      if (callbacks) {
        callbacks.delete(callback)
        if (callbacks.size === 0) {
          this.events.delete(event)
        }
      }
    }
  }

  off(event: string, callback: EventCallback<T>): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.delete(callback)
      if (callbacks.size === 0) {
        this.events.delete(event)
      }
    }
  }

  emit(event: string, data: T): void {
    const callbacks = this.events.get(event)
    if (callbacks) {
      callbacks.forEach(callback => {
        try {
          callback(data)
        } catch (error) {
          console.error(`Error in event listener for "${event}":`, error)
        }
      })
    }
  }

  removeAllListeners(event?: string): void {
    if (event) {
      this.events.delete(event)
    } else {
      this.events.clear()
    }
  }

  hasListeners(event: string): boolean {
    const callbacks = this.events.get(event)
    return callbacks !== undefined && callbacks.size > 0
  }

  listenerCount(event: string): number {
    const callbacks = this.events.get(event)
    return callbacks ? callbacks.size : 0
  }

  eventNames(): string[] {
    return Array.from(this.events.keys())
  }
}
