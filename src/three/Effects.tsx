import { useFrame } from '@react-three/fiber'
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing'
import { type BloomEffect, ToneMappingMode } from 'postprocessing'
import { useRef } from 'react'
import { rig } from './rig'

/** Subtle bloom (intensity follows the scroll choreography) + vignette for depth. */
export function Effects() {
  const bloom = useRef<typeof BloomEffect>(null) // (library types the ref as the class itself)

  useFrame(() => {
    if (bloom.current) (bloom.current as unknown as BloomEffect).intensity = rig.bloom * 0.9
  })

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        ref={bloom}
        mipmapBlur
        intensity={0.9}
        luminanceThreshold={0.85}
        luminanceSmoothing={0.25}
      />
      <Vignette eskil={false} offset={0.2} darkness={0.55} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  )
}
