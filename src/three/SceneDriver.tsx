import { useFrame, useThree } from '@react-three/fiber'
import { rig, updateRig } from './rig'

/** Runs first each frame: updates the shared rig, moves the camera, dims the canvas. */
export function SceneDriver({ reduced }: { reduced: boolean }) {
  const gl = useThree((s) => s.gl)

  useFrame((state, delta) => {
    const { width, height } = state.size
    updateRig(Math.min(delta, 0.1), width, height, reduced)
    const cam = state.camera
    cam.position.set(rig.mx * 0.7, rig.camY + rig.my * 0.45, rig.camZ)
    cam.lookAt(0, rig.camY * 0.4, 0)
    gl.domElement.style.opacity = String(1 - rig.dim)
  }, -10)

  return null
}
