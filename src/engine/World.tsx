import { Canvas, useThree } from '@react-three/fiber'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { NeutralToneMapping } from 'three'
import { useActiveScene, useSession, type Session } from '../game/session'
import { useGame } from '../game/store'
import { isUnlocked } from '../game/world'
import { isCssLandscapeRotated } from '../lib/landscapeLock'
import { useReducedMotion } from '../lib/useReducedMotion'
import { artPalette } from '../theme'
import { Clouds, SkyDome } from './art/Sky'
import {
  CAMERA_FOV,
  CAMERA_NEAR,
  CameraRig,
  INITIAL_CAMERA_POSITION,
  INITIAL_CAMERA_TARGET,
} from './camera/CameraRig'
import { INITIAL_ORBIT } from './camera/orbit'
import type { CameraInputProps } from './camera/cameraInput'
export type { CameraInput, CameraStatus } from './camera/cameraInput'
import { FACTORY_MODEL, modelForScene } from './collision/worldModels'
import { FactoryRoom } from './factory/FactoryRoom'
import { FactoryTrigger } from './factory/FactoryTrigger'
import { Lights } from './Lights'
import { GuideArrow } from './player/GuideArrow'
import { Player } from './player/Player'
import { registerRenderer } from './rendererInfo'
import { SchoolInterior } from './school/SchoolInterior'
import { SchoolTrigger } from './school/SchoolTrigger'
import { Village } from './village/Village'

// Production builds compile the debug overlay out entirely; dev/hooks builds
// load its chunk only when the URL opts in.
const COLLISION_DEBUG_BUILD = import.meta.env.DEV || import.meta.env.VITE_TEST_HOOKS === '1'
const LazyCollisionDebug = COLLISION_DEBUG_BUILD
  ? lazy(() => import('./collision/CollisionDebug').then((module) => ({ default: module.CollisionDebug })))
  : null

/**
 * When `.app-shell` is CSS-rotated 90° into landscape on a portrait phone,
 * `getBoundingClientRect()` swaps width and height so R3F sizes the canvas to
 * portrait (half-width). This keeps the renderer & camera at full landscape size.
 */
function AutoLandscapeViewport() {
  const size = useThree((state) => state?.size)
  const setSize = useThree((state) => state?.setSize)
  const sizeWidth = size?.width ?? 0
  const sizeHeight = size?.height ?? 0

  useEffect(() => {
    if (typeof setSize !== 'function') return
    const sync = () => {
      if (!isCssLandscapeRotated()) return
      const w = Math.max(window.innerWidth, window.innerHeight)
      const h = Math.min(window.innerWidth, window.innerHeight)
      if (w > 0 && h > 0 && (Math.abs(sizeWidth - w) > 2 || Math.abs(sizeHeight - h) > 2)) {
        setSize(w, h)
      }
    }
    sync()
    window.addEventListener('resize', sync)
    window.addEventListener('orientationchange', sync)
    return () => {
      window.removeEventListener('resize', sync)
      window.removeEventListener('orientationchange', sync)
    }
  }, [sizeWidth, sizeHeight, setSize])

  return null
}

/**
 * The 3D world. Village and Factory use separate sky/background, fog and light
 * rigs so the sunny exterior never washes into the enclosed workshop. The
 * camera rig, world model and player remain shared and unchanged.
 */
export function World({ frameloop, ...controls }: { frameloop: Session['frameloop'] } & CameraInputProps) {
  const savedReducedMotion = useGame((store) => store.state.settings.reducedMotion)
  const reducedMotion = useReducedMotion(savedReducedMotion)
  const activeScene = useActiveScene()
  const inSchoolInterior = useSession((session) => session.inSchoolInterior)
  const gardenUnlocked = useGame((store) => isUnlocked(store.state, 'garden'))
  const worldModel = activeScene === 'factory' ? FACTORY_MODEL : modelForScene('village', gardenUnlocked)
  const showCollisionDebug = COLLISION_DEBUG_BUILD
    && typeof window !== 'undefined'
    && window.location.search.includes('collisionDebug=1')
  const orbitRef = useRef({
    ...INITIAL_ORBIT,
    yaw: activeScene === 'factory' ? Math.PI : INITIAL_ORBIT.yaw,
  })
  const keysRef = useRef(new Set<string>())
  // The factory mounts on first entry and stays hidden after exit for instant
  // re-entry. Village stays mounted so returning never rebuilds it.
  const [factoryMounted, setFactoryMounted] = useState(activeScene === 'factory')
  const lastSceneRef = useRef(activeScene)

  useEffect(() => {
    if (activeScene === 'factory') setFactoryMounted(true)
  }, [activeScene])

  useEffect(() => {
    if (lastSceneRef.current === activeScene) return
    lastSceneRef.current = activeScene
    // Enter facing into the room; leave facing back toward the village plaza.
    orbitRef.current.yaw = Math.PI
  }, [activeScene])

  return (
    <Canvas
      aria-hidden="true"
      shadows="percentage"
      dpr={[1, 2]}
      frameloop={frameloop}
      camera={{ position: INITIAL_CAMERA_POSITION, fov: CAMERA_FOV, near: CAMERA_NEAR }}
      onCreated={({ camera, gl }) => {
        camera.position.set(...INITIAL_CAMERA_POSITION)
        camera.lookAt(...INITIAL_CAMERA_TARGET)
        // Neutral tone mapping preserves the midtone hue/saturation of the
        // wax-and-paper palette while compressing sunny highlights.
        gl.toneMapping = NeutralToneMapping
        gl.toneMappingExposure = 1.0
        // Read-only counters are exposed only by the hooks build.
        registerRenderer(gl)
      }}
    >
      <color
        attach="background"
        args={[activeScene === 'village' && !inSchoolInterior ? artPalette.skyHorizon : artPalette.plasterCool]}
      />
      {activeScene === 'village' && !inSchoolInterior && (
        <>
          <fog attach="fog" args={[artPalette.fog, 50, 132]} />
          <SkyDome />
          <Clouds reducedMotion={reducedMotion} />
        </>
      )}
      <Lights scene={inSchoolInterior ? 'factory' : activeScene} />
      <group visible={activeScene === 'village' && !inSchoolInterior}>
        <Village />
      </group>
      {inSchoolInterior && (
        <group>
          <SchoolInterior />
          <SchoolTrigger />
        </group>
      )}
      {factoryMounted && (
        <group visible={activeScene === 'factory' && !inSchoolInterior}>
          <FactoryRoom />
          <FactoryTrigger />
        </group>
      )}
      {showCollisionDebug && LazyCollisionDebug && (
        <Suspense fallback={null}>
          <LazyCollisionDebug model={worldModel} />
        </Suspense>
      )}
      {/* Camera resolves the obstruction before Player reads hidePlayer, so the
          avatar never remains visible for a frame at the closest rung. */}
      <CameraRig reducedMotion={reducedMotion} orbitRef={orbitRef} keysRef={keysRef} {...controls} />
      <Player reducedMotion={reducedMotion} orbitRef={orbitRef} keysRef={keysRef} />
      <GuideArrow reducedMotion={reducedMotion} />
      <AutoLandscapeViewport />
    </Canvas>
  )
}
