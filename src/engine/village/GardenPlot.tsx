import { useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import type { Group } from 'three'
import { growthStage } from '../../game/garden'
import { getAsset } from '../assets/registry'
import { useActiveSave } from '../../game/session'
import { useGame } from '../../game/store'
import { useReducedMotion } from '../../lib/useReducedMotion'
import { artPalette } from '../../theme'
import { GARDEN_BED } from './gardenPoints'
import {
  HARVEST_SECONDS,
  POP_SECONDS,
  harvestPose,
  popScale,
  shouldPlayHarvest,
  swayRotation,
} from './growthAnimation'

/** The timber bed's soil surface; growth sits just above it. */
const BED_TOP_Y = 0.58

function Leaf({ x, y, z, tilt, scale = 1, color = artPalette.leaf }: {
  x: number
  y: number
  z: number
  tilt: number
  scale?: number
  color?: string
}) {
  return (
    <mesh
      position={[x, y, z]}
      rotation={[0, 0, tilt]}
      scale={[0.2 * scale, 0.055 * scale, 0.12 * scale]}
    >
      <sphereGeometry args={[1, 10, 7]} />
      <meshStandardMaterial color={color} roughness={0.9} metalness={0} />
    </mesh>
  )
}

function Stem({ height, color = artPalette.leafDark }: { height: number; color?: string }) {
  return (
    <mesh position={[0, height / 2, 0]}>
      <cylinderGeometry args={[0.026, 0.038, height, 7]} />
      <meshStandardMaterial color={color} roughness={0.9} metalness={0} />
    </mesh>
  )
}

/** A planted seed resting in three soil ridges. */
function Mound() {
  return (
    <group>
      {[-0.26, 0, 0.26].map((x, index) => (
        <mesh key={x} position={[x, 0.035, 0]} scale={[0.3, 0.11, 0.22]}>
          <sphereGeometry args={[1, 10, 7]} />
          <meshStandardMaterial
            color={index === 1 ? artPalette.soilLight : artPalette.soil}
            roughness={1}
            metalness={0}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.095, 0]}>
        <sphereGeometry args={[0.065, 8, 6]} />
        <meshStandardMaterial color={artPalette.sun} roughness={0.8} metalness={0} />
      </mesh>
      <mesh position={[0, 0.14, 0]} rotation={[0, 0, 0.3]}>
        <boxGeometry args={[0.06, 0.16, 0.03]} />
        <meshStandardMaterial color={artPalette.leaf} roughness={0.9} metalness={0} />
      </mesh>
    </group>
  )
}

function Sprout() {
  return (
    <group>
      <Stem height={0.38} />
      <Leaf x={-0.13} y={0.3} z={0.02} tilt={0.75} scale={0.8} />
      <Leaf x={0.13} y={0.34} z={-0.02} tilt={-0.75} scale={0.85} color={artPalette.leafLight} />
      <Leaf x={0} y={0.42} z={0.1} tilt={0.2} scale={0.65} color={artPalette.leafLight} />
      <Leaf x={0} y={0.42} z={-0.1} tilt={-0.2} scale={0.6} />
    </group>
  )
}

function Leafy({ ready }: { ready: boolean }) {
  return (
    <group>
      <Stem height={0.46} />
      {[-0.2, -0.1, 0, 0.1, 0.2].map((x, index) => (
        <Leaf
          key={x}
          x={x}
          y={0.32 + (index % 2) * 0.1}
          z={(index % 3 - 1) * 0.1}
          tilt={x * 3.2}
          scale={0.85 + (index % 2) * 0.1}
          color={index % 2 === 0 ? artPalette.leaf : artPalette.leafLight}
        />
      ))}
      {[-0.12, 0.12].map((x) => (
        <Leaf key={x} x={x} y={0.5} z={0} tilt={x * 2.2} scale={0.65} color={artPalette.leaf} />
      ))}
      {ready && (
        <>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.16, 0.3, 9]} />
            <meshStandardMaterial color={artPalette.carrot} roughness={0.85} metalness={0} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.12, 8, 6]} />
            <meshStandardMaterial color={artPalette.leaf} roughness={0.9} metalness={0} />
          </mesh>
          <mesh position={[0.15, 0.44, 0.08]} rotation={[0, 0, -0.4]}>
            <coneGeometry args={[0.06, 0.16, 6]} />
            <meshStandardMaterial color={artPalette.flowerYellow} roughness={0.85} metalness={0} />
          </mesh>
        </>
      )}
    </group>
  )
}

function Carrot() {
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.14, 0.48, 10]} />
        <meshStandardMaterial color={artPalette.carrot} roughness={0.8} metalness={0} />
      </mesh>
      {[-0.16, -0.08, 0, 0.08, 0.16].map((offset, index) => (
        <Leaf
          key={offset}
          x={0.22}
          y={offset}
          z={0}
          tilt={Math.PI / 2 + (index - 2) * 0.24}
          scale={0.55}
          color={index % 2 === 0 ? artPalette.leaf : artPalette.leafLight}
        />
      ))}
    </group>
  )
}

/**
 * Presentational growth on the garden bed. The four stages follow the pure
 * `growthStage`; a short scale pop on change, a gentle sway and a harvest arc
 * use refs and frame delta, never React state. It reads the active save
 * (practice clone or durable) and never writes.
 */
const WATER_FX_SECONDS = 0.95
const HARVEST_SPARKLES = [
  { dx: -0.35, dz: 0.22, color: '#7AC864' },
  { dx: 0.32, dz: 0.18, color: '#E8B84B' },
  { dx: -0.22, dz: -0.28, color: '#DE7D3B' },
  { dx: 0.28, dz: -0.24, color: '#7AC864' },
  { dx: 0, dz: 0.36, color: '#F5E4A4' },
] as const

export function GardenPlot() {
  getAsset('generated.stage.garden')
  const save = useActiveSave()
  const { planted, waterings } = save.inventory
  const stage = growthStage(save)
  const reducedMotion = useReducedMotion(useGame((store) => store.state.settings.reducedMotion))
  const growthRef = useRef<Group>(null)
  const swayRef = useRef<Group>(null)
  const carrotRef = useRef<Group>(null)
  const waterFxRef = useRef<Group>(null)
  const burstRef = useRef<Group>(null)
  const previousStage = useRef(stage)
  const previousPlanted = useRef(planted)
  const previousWaterings = useRef(waterings)
  const popElapsed = useRef(POP_SECONDS)
  const harvestElapsed = useRef(HARVEST_SECONDS)
  const waterElapsed = useRef(WATER_FX_SECONDS)
  const clock = useRef(0)

  // A preference change mid-pop or mid-arc snaps to the resting frame.
  useEffect(() => {
    if (!reducedMotion) return
    popElapsed.current = POP_SECONDS
    harvestElapsed.current = HARVEST_SECONDS
    waterElapsed.current = WATER_FX_SECONDS
    if (carrotRef.current) carrotRef.current.visible = false
    if (waterFxRef.current) waterFxRef.current.visible = false
    if (burstRef.current) burstRef.current.visible = false
  }, [reducedMotion])

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1)
    clock.current += dt
    if (waterings > previousWaterings.current && !reducedMotion) {
      waterElapsed.current = 0
    }
    previousWaterings.current = waterings

    if (previousStage.current !== stage || previousPlanted.current !== planted) {
      // Only a ready bed emptied by the harvest plays the short arc.
      if (shouldPlayHarvest(previousPlanted.current, planted, previousStage.current, reducedMotion)) {
        harvestElapsed.current = 0
        if (carrotRef.current) carrotRef.current.visible = true
      }
      previousStage.current = stage
      previousPlanted.current = planted
      // Planting and each watering both pop the new growth, so no stage
      // appears at full scale before its animation starts.
      popElapsed.current = reducedMotion ? POP_SECONDS : 0
    }

    if (popElapsed.current < POP_SECONDS) {
      popElapsed.current = Math.min(POP_SECONDS, popElapsed.current + dt)
    }
    if (growthRef.current) growthRef.current.scale.setScalar(popScale(popElapsed.current, reducedMotion))
    if (swayRef.current) {
      const sway = swayRotation(clock.current, reducedMotion)
      swayRef.current.rotation.x = sway.x
      swayRef.current.rotation.z = sway.z
    }

    // Gentle tilting watering can + falling water droplets on watering.
    if (!reducedMotion && waterElapsed.current < WATER_FX_SECONDS) {
      waterElapsed.current = Math.min(WATER_FX_SECONDS, waterElapsed.current + dt)
      const t = waterElapsed.current / WATER_FX_SECONDS
      if (waterFxRef.current) {
        waterFxRef.current.visible = true
        waterFxRef.current.position.set(0.55, 0.72 + Math.sin(t * Math.PI) * 0.14, 0)
        waterFxRef.current.rotation.z = 0.25 + Math.sin(t * Math.PI) * 0.55
      }
    } else if (waterFxRef.current) {
      waterFxRef.current.visible = false
    }

    if (!reducedMotion && harvestElapsed.current < HARVEST_SECONDS) {
      harvestElapsed.current = Math.min(HARVEST_SECONDS, harvestElapsed.current + dt)
      const t = harvestElapsed.current / HARVEST_SECONDS
      const pose = harvestPose(t)
      const carrot = carrotRef.current
      if (carrot) {
        carrot.visible = true
        carrot.position.set(...pose.position)
        carrot.rotation.set(...pose.rotation)
        carrot.scale.setScalar(pose.scale)
      }
      if (burstRef.current) {
        burstRef.current.visible = true
        burstRef.current.position.y = 0.15 + t * 0.85
        burstRef.current.scale.setScalar(0.6 + t * 1.1)
      }
    } else {
      if (carrotRef.current) carrotRef.current.visible = false
      if (burstRef.current) burstRef.current.visible = false
    }
  })

  return (
    <group position={[GARDEN_BED.x + 0.22, BED_TOP_Y, GARDEN_BED.z - 0.28]}>
      <group ref={growthRef}>
        {planted && stage === 0 && <Mound />}
        {stage > 0 && (
          <group ref={swayRef}>
            {stage === 1 && <Sprout />}
            {stage === 2 && <Leafy ready={false} />}
            {stage === 3 && <Leafy ready />}
          </group>
        )}
      </group>
      {/* Animated watering can + natural droplet arc on watering */}
      <group ref={waterFxRef} visible={false}>
        <mesh>
          <cylinderGeometry args={[0.14, 0.16, 0.28, 10]} />
          <meshStandardMaterial color={artPalette.water} roughness={0.6} />
        </mesh>
        <mesh position={[-0.22, 0.04, 0]} rotation={[0, 0, 1.05]}>
          <cylinderGeometry args={[0.028, 0.04, 0.3, 8]} />
          <meshStandardMaterial color={artPalette.waterDeep} roughness={0.6} />
        </mesh>
        {[-0.36, -0.44, -0.52].map((dx, i) => (
          <mesh key={dx} position={[dx, -0.14 - i * 0.14, (i - 1) * 0.08]}>
            <sphereGeometry args={[0.04, 6, 5]} />
            <meshStandardMaterial color="#8BD4F4" roughness={0.3} />
          </mesh>
        ))}
      </group>
      <group ref={carrotRef} visible={false} position={[0, 0.4, 0]}>
        <Carrot />
      </group>
      {/* Natural leaf & sunlit sparkle burst on harvest */}
      <group ref={burstRef} visible={false}>
        {HARVEST_SPARKLES.map((p, idx) => (
          <mesh key={idx} position={[p.dx, idx * 0.06, p.dz]}>
            <octahedronGeometry args={[0.065, 0]} />
            <meshStandardMaterial color={p.color} roughness={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
