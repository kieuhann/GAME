import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group } from 'three'
import { SCHOOL_INTERIOR_ROOMS } from '../../game/data/schoolRooms'
import { useSession } from '../../game/session'
import { artPalette } from '../../theme'
import { SCHOOL_INTERIOR_BOUNDS, SCHOOL_INTERIOR_EXIT } from './schoolModel'

const ROOM_W = SCHOOL_INTERIOR_BOUNDS.maxX - SCHOOL_INTERIOR_BOUNDS.minX + 0.6
const ROOM_D = SCHOOL_INTERIOR_BOUNDS.maxZ - SCHOOL_INTERIOR_BOUNDS.minZ + 0.6
const WALL_H = 4.2

/** Friendly animated 3D teacher NPC standing in each classroom. */
function TeacherNpc({ x, z, rotY, shirtColor, accentColor }: {
  x: number
  z: number
  rotY: number
  shirtColor: string
  accentColor: string
}) {
  const armRef = useRef<Group>(null)
  const headRef = useRef<Group>(null)
  const clockRef = useRef(Math.abs(x + z))

  useFrame((_, dt) => {
    clockRef.current += Math.min(dt, 0.1)
    if (armRef.current) {
      armRef.current.rotation.z = 2.35 + Math.sin(clockRef.current * 4.2) * 0.25
    }
    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(clockRef.current * 1.6) * 0.06
    }
  })

  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      {/* Shoes & legs */}
      <mesh position={[-0.12, 0.28, 0]}><cylinderGeometry args={[0.08, 0.08, 0.56, 8]} /><meshStandardMaterial color="#4B3E36" roughness={0.9} /></mesh>
      <mesh position={[0.12, 0.28, 0]}><cylinderGeometry args={[0.08, 0.08, 0.56, 8]} /><meshStandardMaterial color="#4B3E36" roughness={0.9} /></mesh>
      {/* Dress / cardigan torso */}
      <mesh position={[0, 0.88, 0]} castShadow><cylinderGeometry args={[0.22, 0.28, 0.72, 10]} /><meshStandardMaterial color={shirtColor} roughness={0.85} /></mesh>
      {/* Scarf / apron collar */}
      <mesh position={[0, 1.18, 0.02]}><cylinderGeometry args={[0.2, 0.22, 0.14, 10]} /><meshStandardMaterial color={accentColor} roughness={0.85} /></mesh>
      {/* Left arm */}
      <mesh position={[-0.28, 0.92, 0]} rotation={[0, 0, 0.18]}><capsuleGeometry args={[0.065, 0.34, 4, 8]} /><meshStandardMaterial color={shirtColor} roughness={0.85} /></mesh>
      {/* Waving right arm */}
      <group ref={armRef} position={[0.28, 1.12, 0]}>
        <mesh position={[0, -0.18, 0]}><capsuleGeometry args={[0.065, 0.32, 4, 8]} /><meshStandardMaterial color={shirtColor} roughness={0.85} /></mesh>
      </group>
      {/* Head, hair bun & friendly eyes */}
      <group ref={headRef} position={[0, 1.44, 0]}>
        <mesh castShadow><sphereGeometry args={[0.22, 12, 10]} /><meshStandardMaterial color={artPalette.skin} roughness={0.85} /></mesh>
        <mesh position={[0, 0.06, -0.05]}><sphereGeometry args={[0.23, 12, 10]} /><meshStandardMaterial color="#5A3C2A" roughness={0.9} /></mesh>
        <mesh position={[0, 0.22, -0.14]}><sphereGeometry args={[0.11, 10, 8]} /><meshStandardMaterial color="#5A3C2A" roughness={0.9} /></mesh>
        <mesh position={[-0.075, 0.02, 0.19]}><sphereGeometry args={[0.024, 6, 6]} /><meshStandardMaterial color="#2A201A" /></mesh>
        <mesh position={[0.075, 0.02, 0.19]}><sphereGeometry args={[0.024, 6, 6]} /><meshStandardMaterial color="#2A201A" /></mesh>
      </group>
    </group>
  )
}

/** Wooden school desk & chair set. */
function DeskSet({ x, z, rotY = 0 }: { x: number; z: number; rotY?: number }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      {/* Table top & legs */}
      <mesh position={[0, 0.64, 0]} castShadow><boxGeometry args={[1.05, 0.08, 0.56]} /><meshStandardMaterial color="#D6A975" roughness={0.85} /></mesh>
      {[-0.44, 0.44].flatMap((lx) => [-0.2, 0.2].map((lz) => (
        <mesh key={`${lx}-${lz}`} position={[lx, 0.32, lz]}>
          <boxGeometry args={[0.07, 0.64, 0.07]} />
          <meshStandardMaterial color="#8E603B" roughness={0.9} />
        </mesh>
      )))}
      {/* Chair */}
      <mesh position={[0, 0.36, 0.46]}><boxGeometry args={[0.42, 0.06, 0.4]} /><meshStandardMaterial color="#C9945E" roughness={0.85} /></mesh>
      <mesh position={[0, 0.58, 0.63]}><boxGeometry args={[0.42, 0.42, 0.06]} /><meshStandardMaterial color="#B9824D" roughness={0.85} /></mesh>
      <mesh position={[0, 0.18, 0.46]}><boxGeometry args={[0.34, 0.34, 0.34]} /><meshStandardMaterial color="#8E603B" roughness={0.9} /></mesh>
    </group>
  )
}

/**
 * Walkable 3D School Interior with central sunny corridor and 4 furnished
 * classrooms: Color, Veggie, Environment (Recycling), and Practical Lab.
 */
export function SchoolInterior() {
  const nearbyRoom = useSession((session) => session.nearbySchoolRoom)

  return (
    <group>
      {/* Warm wooden school floor & central corridor carpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[ROOM_W, ROOM_D]} />
        <meshStandardMaterial color="#EBD6B3" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.8, ROOM_D - 0.8]} />
        <meshStandardMaterial color="#DCEAD4" roughness={0.95} />
      </mesh>

      {/* Four pastel floor rugs marking each classroom */}
      {SCHOOL_INTERIOR_ROOMS.map((room) => (
        <group key={room.id} position={[room.x, 0, room.z]}>
          <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[5.4, 4.2]} />
            <meshStandardMaterial
              color={nearbyRoom === room.id ? '#FFF2C2' : '#F8EED8'}
              roughness={0.95}
            />
          </mesh>
          {/* Glowing interaction floor mat ring */}
          <mesh position={[0, 0.026, 0.25]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.55, 0.72, 24]} />
            <meshBasicMaterial color={room.accent} />
          </mesh>
        </group>
      ))}

      {/* Four enclosing walls + sage wainscoting + sunlit windows */}
      {/* North wall */}
      <mesh position={[0, WALL_H / 2, -ROOM_D / 2]}><boxGeometry args={[ROOM_W, WALL_H, 0.3]} /><meshStandardMaterial color="#FAF1DC" roughness={0.95} /></mesh>
      <mesh position={[0, 0.65, -ROOM_D / 2 + 0.16]}><boxGeometry args={[ROOM_W, 1.3, 0.06]} /><meshStandardMaterial color="#9BBF92" roughness={0.92} /></mesh>
      {/* South wall with exit doorway */}
      <mesh position={[-ROOM_W / 4 - 0.7, WALL_H / 2, ROOM_D / 2]}><boxGeometry args={[ROOM_W / 2 - 1.4, WALL_H, 0.3]} /><meshStandardMaterial color="#FAF1DC" roughness={0.95} /></mesh>
      <mesh position={[ROOM_W / 4 + 0.7, WALL_H / 2, ROOM_D / 2]}><boxGeometry args={[ROOM_W / 2 - 1.4, WALL_H, 0.3]} /><meshStandardMaterial color="#FAF1DC" roughness={0.95} /></mesh>
      <mesh position={[0, 3.45, ROOM_D / 2]}><boxGeometry args={[2.8, 1.5, 0.3]} /><meshStandardMaterial color="#FAF1DC" roughness={0.95} /></mesh>
      {/* West & East walls */}
      <mesh position={[-ROOM_W / 2, WALL_H / 2, 0]}><boxGeometry args={[0.3, WALL_H, ROOM_D]} /><meshStandardMaterial color="#F7EBD2" roughness={0.95} /></mesh>
      <mesh position={[ROOM_W / 2, WALL_H / 2, 0]}><boxGeometry args={[0.3, WALL_H, ROOM_D]} /><meshStandardMaterial color="#F7EBD2" roughness={0.95} /></mesh>

      {/* Exit doorway frame & doormat */}
      <group position={[SCHOOL_INTERIOR_EXIT.x, 0, SCHOOL_INTERIOR_EXIT.z + 0.35]}>
        <mesh position={[-1.35, 1.4, 0]}><boxGeometry args={[0.2, 2.8, 0.25]} /><meshStandardMaterial color="#7C5335" /></mesh>
        <mesh position={[1.35, 1.4, 0]}><boxGeometry args={[0.2, 2.8, 0.25]} /><meshStandardMaterial color="#7C5335" /></mesh>
        <mesh position={[0, 2.8, 0]}><boxGeometry args={[2.9, 0.22, 0.25]} /><meshStandardMaterial color="#7C5335" /></mesh>
        <mesh position={[0, 0.03, -0.45]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.9, 0.9]} /><meshStandardMaterial color="#D87A4A" /></mesh>
      </group>

      {/* ── Classroom 1 (NW): Lớp học Màu Sắc ── */}
      <group>
        {/* Chalkboard with color swatches */}
        <mesh position={[-4.5, 2.1, -5.5]}><boxGeometry args={[2.8, 1.35, 0.1]} /><meshStandardMaterial color="#345943" roughness={0.85} /></mesh>
        {['#D87A4A', '#DFA93B', '#A83856', '#5D9955', '#5E9AC0'].map((hex, i) => (
          <mesh key={hex} position={[-5.3 + i * 0.4, 2.1, -5.42]}>
            <sphereGeometry args={[0.13, 10, 8]} />
            <meshStandardMaterial color={hex} roughness={0.6} />
          </mesh>
        ))}
        {/* Paint table & jars */}
        <DeskSet x={-5.6} z={-3.9} />
        {['#D87A4A', '#DFA93B', '#A83856'].map((hex, i) => (
          <mesh key={hex} position={[-5.9 + i * 0.3, 0.78, -3.9]}>
            <cylinderGeometry args={[0.08, 0.08, 0.2, 8]} />
            <meshStandardMaterial color={hex} />
          </mesh>
        ))}
        <TeacherNpc x={-3.5} z={-4.1} rotY={0.3} shirtColor="#D87A4A" accentColor="#FAF1DC" />
      </group>

      {/* ── Classroom 2 (NE): Lớp học Rau Củ ── */}
      <group>
        <mesh position={[4.5, 2.1, -5.5]}><boxGeometry args={[2.8, 1.35, 0.1]} /><meshStandardMaterial color="#345943" roughness={0.85} /></mesh>
        <DeskSet x={5.6} z={-3.9} />
        {/* Sculpted 3D veggie specimens on classroom display table */}
        <mesh position={[5.2, 0.76, -3.9]} rotation={[0, 0, Math.PI / 2]}><coneGeometry args={[0.08, 0.34, 8]} /><meshStandardMaterial color="#DE7D3B" /></mesh>
        <mesh position={[5.6, 0.78, -3.9]}><sphereGeometry args={[0.11, 10, 8]} /><meshStandardMaterial color="#D4473A" /></mesh>
        <mesh position={[5.95, 0.79, -3.9]}><sphereGeometry args={[0.12, 10, 8]} /><meshStandardMaterial color="#77B56B" /></mesh>
        <TeacherNpc x={3.5} z={-4.1} rotY={-0.3} shirtColor="#6CA86B" accentColor="#F6E8BA" />
      </group>

      {/* ── Classroom 3 (SW): Lớp học Môi Trường ── */}
      <group>
        <mesh position={[-7.5, 2.1, 2.2]} rotation={[0, Math.PI / 2, 0]}><boxGeometry args={[2.4, 1.3, 0.1]} /><meshStandardMaterial color="#345943" roughness={0.85} /></mesh>
        {/* 3 color-coded Recycling Bins */}
        {[
          { ox: -6.1, color: '#5D9955' },
          { ox: -5.5, color: '#5E9AC0' },
          { ox: -4.9, color: '#D9A434' },
        ].map((bin) => (
          <group key={bin.ox} position={[bin.ox, 0, 3.3]}>
            <mesh position={[0, 0.38, 0]} castShadow><boxGeometry args={[0.42, 0.76, 0.42]} /><meshStandardMaterial color={bin.color} roughness={0.8} /></mesh>
            <mesh position={[0, 0.8, 0]}><boxGeometry args={[0.46, 0.08, 0.46]} /><meshStandardMaterial color="#3A2F26" /></mesh>
          </group>
        ))}
        {/* Potted sapling */}
        <mesh position={[-6.7, 0.25, 1.4]}><cylinderGeometry args={[0.2, 0.15, 0.42, 8]} /><meshStandardMaterial color="#C87549" /></mesh>
        <mesh position={[-6.7, 0.85, 1.4]}><sphereGeometry args={[0.34, 10, 8]} /><meshStandardMaterial color="#6AA85E" /></mesh>
        <TeacherNpc x={-3.5} z={3.3} rotY={Math.PI - 0.3} shirtColor="#5E9AC0" accentColor="#DCEAD4" />
      </group>

      {/* ── Classroom 4 (SE): Phòng Thực Hành ── */}
      <group>
        <mesh position={[7.5, 2.1, 2.2]} rotation={[0, -Math.PI / 2, 0]}><boxGeometry args={[2.4, 1.3, 0.1]} /><meshStandardMaterial color="#345943" roughness={0.85} /></mesh>
        <DeskSet x={5.6} z={3.3} rotY={Math.PI} />
        {/* Craft lab mortar & wax blocks */}
        <mesh position={[5.3, 0.76, 3.3]}><cylinderGeometry args={[0.14, 0.1, 0.18, 10]} /><meshStandardMaterial color="#C49A6C" /></mesh>
        <mesh position={[5.8, 0.76, 3.3]}><boxGeometry args={[0.26, 0.14, 0.18]} /><meshStandardMaterial color="#E6B84A" /></mesh>
        <TeacherNpc x={3.5} z={3.3} rotY={Math.PI + 0.3} shirtColor="#D9A434" accentColor="#FAF1DC" />
      </group>

      {/* Warm classroom pendant ceiling lights */}
      {[-3.6, 3.6].map((x) => (
        <pointLight key={x} position={[x, 3.6, 0]} intensity={0.7} distance={14} color="#FFF1D4" />
      ))}
    </group>
  )
}
