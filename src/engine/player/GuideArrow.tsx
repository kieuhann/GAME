import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { FACTORY_STATIONS, nextStep } from '../../game/factory'
import { activeSave } from '../../game/practice'
import { useSession } from '../../game/session'
import { useGame } from '../../game/store'
import type { Chapter } from '../../game/types'
import { ZONE_ANCHORS } from '../worldLayout'
import { getPlayerPose } from './pose'

const CHAPTER_TARGETS: Partial<Record<Chapter, { x: number; z: number }>> = {
  intro: ZONE_ANCHORS.school,
  school: ZONE_ANCHORS.school,
  garden: ZONE_ANCHORS.garden,
  factory: ZONE_ANCHORS.factory,
  studio: ZONE_ANCHORS.studio,
  gallery: ZONE_ANCHORS.gallery,
}

/**
 * Dynamic 3D ground wayfinding arrow beneath/ahead of the player's feet.
 * Smoothly rotates toward the next quest zone (Village) or next active
 * workshop station (Factory) so children always know where to walk next
 * without needing walls of text. Purely ref-driven inside `useFrame`.
 */
export function GuideArrow({ reducedMotion }: { reducedMotion: boolean }) {
  const arrowRef = useRef<Group>(null)
  const bobClockRef = useRef(0)

  useFrame((_, dt) => {
    const group = arrowRef.current
    if (!group) return

    const session = useSession.getState()
    if (session.panel !== null || session.frameloop !== 'always') {
      group.visible = false
      return
    }

    const save = activeSave(session, useGame.getState().state)
    let target: { x: number; z: number } | null = null

    if (save.world.sceneId === 'factory') {
      const step = nextStep(save)
      const station = step === null ? null : FACTORY_STATIONS.find((s) => s.id === step) ?? null
      if (station) target = { x: station.x, z: station.z }
    } else {
      target = CHAPTER_TARGETS[save.quest.chapter] ?? null
    }

    if (!target) {
      group.visible = false
      return
    }

    const pose = getPlayerPose()
    const dx = target.x - pose.x
    const dz = target.z - pose.z
    const dist = Math.hypot(dx, dz)

    // Hide once the player is already right next to the destination.
    if (!Number.isFinite(dist) || dist < 2.2) {
      group.visible = false
      return
    }

    bobClockRef.current += Math.min(dt, 0.1)
    const dirX = dx / dist
    const dirZ = dz / dist
    const pulse = reducedMotion ? 0 : Math.sin(bobClockRef.current * 4.2) * 0.1
    const radius = 0.96 + pulse
    const yaw = Math.atan2(dirX, dirZ)

    group.visible = true
    group.position.set(pose.x + dirX * radius, (pose.y ?? 0) + 0.12, pose.z + dirZ * radius)
    group.rotation.set(0, yaw, 0)
  })

  return (
    <group ref={arrowRef} visible={false}>
      {/* Soft warm earth-gold ground chevron */}
      <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.26, 0.44, 4]} />
        <meshStandardMaterial color="#E6B23C" emissive="#C98D1A" emissiveIntensity={0.42} roughness={0.55} />
      </mesh>
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[0.16, 0.08, 0.34]} />
        <meshStandardMaterial color="#F2CC68" emissive="#C98D1A" emissiveIntensity={0.35} roughness={0.6} />
      </mesh>
    </group>
  )
}
