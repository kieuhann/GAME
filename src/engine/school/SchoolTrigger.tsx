import { useFrame } from '@react-three/fiber'
import { SCHOOL_INTERIOR_ROOMS, type SchoolInteriorRoomId } from '../../game/data/schoolRooms'
import { useSession } from '../../game/session'
import { useGame } from '../../game/store'
import { playSfx } from '../../lib/audio'
import { consumeInteract, getPlayerPose, setPlayerPose, teleportPlayer } from '../player/pose'
import { SCHOOL_INTERIOR_EXIT } from './schoolModel'

const ROOM_RANGE = 2.5
const EXIT_RANGE = 1.9

/**
 * Proximity sensor active only while walking inside the 3D School building.
 * Lets the player touch/interact with any of the 4 classroom teachers/tables
 * or walk out the south doorway back into the Village.
 */
export function SchoolTrigger() {
  useFrame(() => {
    const session = useSession.getState()
    if (!session.inSchoolInterior) return

    const interact = consumeInteract()
    if (session.panel !== null || session.frameloop !== 'always') {
      session.setNearbySchoolRoom(null)
      return
    }

    const pose = getPlayerPose()
    const exitDist = Math.hypot(pose.x - SCHOOL_INTERIOR_EXIT.x, pose.z - SCHOOL_INTERIOR_EXIT.z)
    if (exitDist <= EXIT_RANGE) {
      session.setNearbySchoolRoom('exit')
      if (interact) {
        playSfx('door', useGame.getState().state.settings)
        session.exitSchoolInterior()
        setPlayerPose({ x: 0, y: 0, z: -13.4, yaw: 0 })
        teleportPlayer(0, -13.4, 0)
      }
      return
    }

    let nearest: SchoolInteriorRoomId | null = null
    let bestDist = ROOM_RANGE
    for (const room of SCHOOL_INTERIOR_ROOMS) {
      const dist = Math.hypot(pose.x - room.x, pose.z - room.z)
      if (dist < bestDist) {
        bestDist = dist
        nearest = room.id
      }
    }

    session.setNearbySchoolRoom(nearest)
    if (nearest !== null && interact) {
      playSfx('click', useGame.getState().state.settings)
      session.openSchoolRoom(nearest)
    }
  })

  return null
}
