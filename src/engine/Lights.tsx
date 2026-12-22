import { getAsset } from './assets/registry'

/**
 * Scene-specific storybook lighting.
 *
 * Village: a warm high sun, a cool opposite fill, and a sand-tinted hemisphere
 * bounce so shaded facades stay colorful rather than turning green/brown.
 * Factory: warm neutral workshop light without the exterior fog or sun/shadow
 * rig, preserving a readable interior next to the brighter outdoors.
 */
export function Lights({ scene }: { scene: 'village' | 'factory' }) {
  getAsset('generated.stage.lighting')
  if (scene === 'factory') {
    return (
      <>
        <hemisphereLight args={['#FFF7E4', '#E6C69C', 1.16]} />
        <ambientLight intensity={0.22} color="#FFF2D6" />
        <directionalLight position={[4, 9, 6]} intensity={0.65} color="#FFEBC2" />
        <directionalLight position={[-5, 5, -4]} intensity={0.3} color="#E6EFE7" />
      </>
    )
  }
  return (
    <>
      <hemisphereLight args={['#F2F8FC', '#E8CEA3', 1.04]} />
      <ambientLight intensity={0.18} color="#FFF5DF" />
      <directionalLight
        castShadow
        position={[12, 30, 16]}
        intensity={2.15}
        color="#FFF0CC"
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-32}
        shadow-camera-right={32}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-camera-near={1}
        shadow-camera-far={78}
        shadow-bias={-0.00045}
        shadow-normalBias={0.035}
      />
      <directionalLight position={[-13, 17, -17]} intensity={0.86} color="#E1EEF4" />
    </>
  )
}
