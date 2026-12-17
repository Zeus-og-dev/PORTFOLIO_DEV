import { useSyncExternalStore } from 'react'

interface LoadState {
  progress: number
  ready: boolean
}

let state: LoadState = { progress: 0, ready: false }
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((fn) => fn())
}

/** Progress only ever moves forward. */
export function setProgress(progress: number) {
  if (state.ready || progress <= state.progress) return
  state = { ...state, progress: Math.min(99, progress) }
  emit()
}

export function markReady() {
  if (state.ready) return
  state = { progress: 100, ready: true }
  emit()
}

export function useLoadState() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn)
      return () => {
        listeners.delete(fn)
      }
    },
    () => state,
  )
}
