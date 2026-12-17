import { useSyncExternalStore } from 'react'
import { sceneState, subscribeScene } from '../three/sceneState'

/** Index (0–4) of the section currently nearest to the viewport focus. */
export function useActiveStage(): number {
  return useSyncExternalStore(
    subscribeScene,
    () => Math.round(sceneState.stage),
    () => 0,
  )
}
