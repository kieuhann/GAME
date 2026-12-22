import { Merged } from '@react-three/drei'
import { useGame } from '../../../game/store'
import { isUnlocked } from '../../../game/world'
import { artPalette } from '../../../theme'
import {
  GARDEN_ARCH_BOX,
  GARDEN_FENCE,
  GARDEN_GATE_BAR,
  GARDEN_GATE_SIGN_BOX,
  GARDEN_GATE_SIGN_DOT,
  GARDEN_GATE_SIGN_STEM,
  GARDEN_GATE_TRIM_BOXES,
  GARDEN_POST_BOXES,
  GARDEN_POST_CAP_BOXES,
  GARDEN_RAIL_BOXES,
  HERO_FOOTPRINTS,
  type LayoutBox,
} from '../../worldLayout'
import {
  GARDEN_BED_LOCALS,
  GARDEN_BED_POST_HALF,
  GARDEN_BED_POST_OFFSET_X,
  GARDEN_BED_POST_OFFSET_Z,
  GARDEN_BED_SOIL_HALF_DEPTH,
  GARDEN_BED_SOIL_HALF_WIDTH,
  GARDEN_BED_TRIM_HALF_DEPTH,
  GARDEN_BED_TRIM_HALF_WIDTH,
  GARDEN_CAN_BODY_RADIUS,
  GARDEN_CAN_HANDLE_DEPTH,
  GARDEN_CAN_HANDLE_Z,
  GARDEN_CAN_LOCAL,
  GARDEN_CAN_SPOUT_CENTER_X,
  GARDEN_CAN_SPOUT_CENTER_Y,
  GARDEN_CAN_SPOUT_LENGTH,
  GARDEN_CAN_SPOUT_RADIUS,
  GARDEN_CAN_SPOUT_TILT,
  GARDEN_TRELLIS_LOCAL_X,
} from '../gardenPoints'
import { MERGED_MESHES, type Part } from './shared'
import { LandmarkSign } from '../signage'

const gardenRect = HERO_FOOTPRINTS.garden

function toLocal({ position: [x, y, z] }: LayoutBox): [number, number, number] {
  return [x - gardenRect.x, y, z - gardenRect.z]
}

function GardenRail({ Box, box, color }: {
  Box: Part
  box: LayoutBox
  color: string
}) {
  return <Box position={toLocal(box)} scale={box.size} color={color} />
}

export function Garden() {
  const gardenUnlocked = useGame((store) => isUnlocked(store.state, 'garden'))
  const beds: Array<[number, number]> = GARDEN_BED_LOCALS.map(({ x, z }) => [x, z])

  return (
    <>
    <Merged meshes={MERGED_MESHES} castShadow receiveShadow>
      {(Box, Cylinder, Cone, Sphere) => (
        <>
          {GARDEN_RAIL_BOXES.map((box, index) => (
            <GardenRail key={index} Box={Box} box={box} color={artPalette.cream} />
          ))}
          {GARDEN_POST_BOXES.map((box, index) => (
            <GardenRail key={`post-${index}`} Box={Box} box={box} color={artPalette.timber} />
          ))}
          {GARDEN_POST_CAP_BOXES.map((box, index) => (
            <GardenRail key={`cap-${index}`} Box={Box} box={box} color={artPalette.leaf} />
          ))}
          <GardenRail Box={Box} box={GARDEN_ARCH_BOX} color={artPalette.leaf} />
          {/* shallow pitched arbor roof above the gate */}
          <Box position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x, 3.06, -0.76]} rotation={[-0.24, 0, 0]} scale={[0.5, 0.14, 1.7]} color={artPalette.leafDark} />
          <Box position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x, 3.06, 0.76]} rotation={[0.24, 0, 0]} scale={[0.5, 0.14, 1.7]} color={artPalette.leafDark} />
          <Sphere position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x, 3.44, 0]} scale={[0.2, 0.14, 0.3]} color={artPalette.leaf} />
          {/* Cream lintel line beneath the leafy arch beam plus stone plinths
              and cream collars ground the timber posts into the garden. */}
          <Box position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x - 0.27, 2.5, 0]} scale={[0.1, 0.09, 3.3]} color={artPalette.plasterCool} />
          {[-1.35, 1.35].map((z) => (
            <group key={`arch-post-trim-${z}`}>
              <Box position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x, 0.16, z]} scale={[0.86, 0.32, 0.86]} color={artPalette.stone} />
              <Box position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x, 2.32, z]} scale={[0.79, 0.1, 0.79]} color={artPalette.plasterCool} />
            </group>
          ))}
          {[-1.3, -0.55, 0.55, 1.3].map((z, index) => (
            <group key={z}>
              <Sphere
                position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x - 0.22, 3.06 - Math.abs(z) * 0.035, z]}
                scale={[0.22, 0.16, 0.24]}
                color={index % 2 === 0 ? artPalette.leaf : artPalette.leafLight}
              />
              {index % 2 === 0 && (
                <Sphere
                  position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x - 0.34, 3.0, z + 0.12]}
                  scale={[0.09, 0.09, 0.09]}
                  color={artPalette.flowerPink}
                />
              )}
            </group>
          ))}

          {/* pickets give the collider rails a readable fence silhouette */}
          {GARDEN_FENCE.flatMap((rail, railIndex) => {
            const alongX = rail.hw > rail.hd
            const count = alongX ? Math.floor((rail.hw * 2) / 0.45) : Math.floor((rail.hd * 2) / 0.45)
            return Array.from({ length: count }, (_, picket) => {
              const offset = -((count - 1) * 0.45) / 2 + picket * 0.45
              return (
                <Box
                  key={`picket-${railIndex}-${picket}`}
                  position={[
                    rail.x - gardenRect.x + (alongX ? offset : 0),
                    0.54,
                    rail.z - gardenRect.z + (alongX ? 0 : offset),
                  ]}
                  scale={[0.12, 1.08, 0.12]}
                  color={picket % 2 === 0 ? artPalette.cream : artPalette.plaster}
                />
              )
            })
          })}

          {beds.map(([x, z], index) => (
            <group key={index}>
              <Box
                position={[x, 0.28, z]}
                scale={[GARDEN_BED_SOIL_HALF_WIDTH * 2, 0.5, GARDEN_BED_SOIL_HALF_DEPTH * 2]}
                color={artPalette.soil}
              />
              <Box
                position={[x, 0.54, z]}
                scale={[(GARDEN_BED_TRIM_HALF_WIDTH - 0.15) * 2, 0.08, (GARDEN_BED_TRIM_HALF_DEPTH - 0.12) * 2]}
                color={artPalette.soilLight}
              />
              {/* Plowed natural soil ridges (luống đất có rãnh) inside each raised bed */}
              {[-0.42, 0, 0.42].map((rz) => (
                <Cylinder
                  key={`ridge-${index}-${rz}`}
                  position={[x, 0.585, z + rz]}
                  rotation={[0, 0, Math.PI / 2]}
                  scale={[0.11, (GARDEN_BED_TRIM_HALF_WIDTH - 0.25) * 2, 0.09]}
                  color={artPalette.soil}
                />
              ))}
              <Box
                position={[x, 0.55, z - GARDEN_BED_POST_OFFSET_Z]}
                scale={[GARDEN_BED_TRIM_HALF_WIDTH * 2, 0.16, GARDEN_BED_POST_HALF * 1.8]}
                color={artPalette.timber}
              />
              <Box
                position={[x, 0.55, z + GARDEN_BED_POST_OFFSET_Z]}
                scale={[GARDEN_BED_TRIM_HALF_WIDTH * 2, 0.16, GARDEN_BED_POST_HALF * 1.8]}
                color={artPalette.timberLight}
              />
              <Box
                position={[x - GARDEN_BED_POST_OFFSET_X, 0.55, z]}
                scale={[GARDEN_BED_POST_HALF * 1.8, 0.16, GARDEN_BED_TRIM_HALF_DEPTH * 2]}
                color={artPalette.timber}
              />
              <Box
                position={[x + GARDEN_BED_POST_OFFSET_X, 0.55, z]}
                scale={[GARDEN_BED_POST_HALF * 1.8, 0.16, GARDEN_BED_TRIM_HALF_DEPTH * 2]}
                color={artPalette.timberLight}
              />
              {[
                [-GARDEN_BED_POST_OFFSET_X, -GARDEN_BED_POST_OFFSET_Z],
                [-GARDEN_BED_POST_OFFSET_X, GARDEN_BED_POST_OFFSET_Z],
                [GARDEN_BED_POST_OFFSET_X, -GARDEN_BED_POST_OFFSET_Z],
                [GARDEN_BED_POST_OFFSET_X, GARDEN_BED_POST_OFFSET_Z],
              ].map(([cx, cz], corner) => (
                <Box
                  key={corner}
                  position={[x + (cx ?? 0), 0.32, z + (cz ?? 0)]}
                  scale={[GARDEN_BED_POST_HALF * 2, 0.64, GARDEN_BED_POST_HALF * 2]}
                  color={artPalette.timberDark}
                />
              ))}
              {index > 0 && (
                <>
                  {[-0.42, -0.14, 0.14, 0.42].map((offset, leafIndex) => (
                    <group key={offset}>
                      <Cylinder
                        position={[x + offset, 0.76, z + (leafIndex % 2 === 0 ? 0.14 : -0.12)]}
                        scale={[0.025, 0.42, 0.025]}
                        color={index === 2 ? '#9C314E' : artPalette.leafDark}
                      />
                      <Sphere
                        position={[x + offset - 0.1, 0.94, z + (leafIndex % 2 === 0 ? 0.16 : -0.1)]}
                        scale={[0.2, 0.1, 0.14]}
                        color={leafIndex % 2 === 0 ? artPalette.leaf : artPalette.leafLight}
                      />
                    </group>
                  ))}
                  {index === 1 && (
                    <>
                      {/* Long tapered carrot + multi-layered 3D cabbage head */}
                      <Cone position={[x - 0.36, 0.64, z - 0.06]} rotation={[Math.PI, 0, 0]} scale={[0.12, 0.28, 0.12]} color={artPalette.carrot} />
                      <group position={[x + 0.24, 0.68, z + 0.08]}>
                        <Sphere position={[0, 0, 0]} scale={[0.16, 0.15, 0.16]} color="#94CC86" />
                        <Sphere position={[-0.1, -0.02, 0.08]} scale={[0.13, 0.12, 0.08]} color="#6AA85E" />
                        <Sphere position={[0.1, -0.02, 0.08]} scale={[0.13, 0.12, 0.08]} color="#7AB86E" />
                        <Sphere position={[0, -0.02, -0.11]} scale={[0.15, 0.12, 0.08]} color="#5C9953" />
                      </group>
                    </>
                  )}
                  {index === 2 && (
                    <>
                      {/* Bulbous beetroots + round glossy tomatoes with green star calyx */}
                      <Sphere position={[x - 0.34, 0.65, z + 0.06]} scale={[0.14, 0.12, 0.14]} color="#9E3150" />
                      <Sphere position={[x + 0.02, 0.66, z - 0.1]} scale={[0.13, 0.12, 0.13]} color="#D4473A" />
                      <Cone position={[x + 0.02, 0.77, z - 0.1]} scale={[0.06, 0.04, 0.06]} color="#4F8A4D" />
                      <Sphere position={[x + 0.34, 0.66, z + 0.1]} scale={[0.13, 0.12, 0.13]} color="#D4473A" />
                      <Cone position={[x + 0.34, 0.77, z + 0.1]} scale={[0.06, 0.04, 0.06]} color="#4F8A4D" />
                    </>
                  )}
                </>
              )}
            </group>
          ))}

          {/* trellis beam, lush vines and hanging gac fruits */}
          <Box
            position={[GARDEN_TRELLIS_LOCAL_X, 2.3, 0]}
            scale={[0.1, 0.1, 3.3]}
            color={artPalette.timberLight}
          />
          {[-1.2, -0.4, 0.4, 1.2].map((offset, index) => (
            <group key={offset}>
              <Sphere
                position={[GARDEN_TRELLIS_LOCAL_X - 0.07, 1.45 + (index % 2) * 0.55, offset]}
                scale={[0.13, 0.32, 0.13]}
                color={index % 2 === 0 ? artPalette.leaf : artPalette.leafLight}
              />
              {index % 2 === 1 && (
                <Sphere
                  position={[GARDEN_TRELLIS_LOCAL_X - 0.18, 1.72, offset]}
                  scale={[0.14, 0.17, 0.14]}
                  color="#CF4D32"
                />
              )}
            </group>
          ))}

          {/* a sand route and stepping stones make the inside of the plot legible */}
          <Box position={[-1.55, 0.022, -2.35]} scale={[5.1, 0.012, 1.05]} color={artPalette.pathLight} />
          {[-3.5, -2.3, -1.1].map((x, index) => (
            <Box
              key={x}
              position={[x, 0.032, -2.35]}
              rotation={[0, index * 0.25, 0]}
              scale={[0.5, 0.012, 0.34]}
              color={artPalette.stoneLight}
            />
          ))}

          {/* watering can: body, lid, spout and handle */}
          <group position={[GARDEN_CAN_LOCAL.x, 0, GARDEN_CAN_LOCAL.z]}>
            <Cylinder
              position={[0, 0.3, 0]}
              scale={[GARDEN_CAN_BODY_RADIUS, 0.56, GARDEN_CAN_BODY_RADIUS]}
              color={artPalette.water}
            />
            <Cylinder
              position={[0, 0.62, 0]}
              scale={[GARDEN_CAN_BODY_RADIUS + 0.03, 0.1, GARDEN_CAN_BODY_RADIUS + 0.03]}
              color={artPalette.waterDeep}
            />
            <Cylinder
              position={[GARDEN_CAN_SPOUT_CENTER_X, GARDEN_CAN_SPOUT_CENTER_Y, 0]}
              rotation={[0, 0, GARDEN_CAN_SPOUT_TILT]}
              scale={[GARDEN_CAN_SPOUT_RADIUS, GARDEN_CAN_SPOUT_LENGTH, GARDEN_CAN_SPOUT_RADIUS]}
              color={artPalette.water}
            />
            {/* Watering can shower rose head */}
            <Cone
              position={[GARDEN_CAN_SPOUT_CENTER_X + 0.16, GARDEN_CAN_SPOUT_CENTER_Y + 0.16, 0]}
              rotation={[0, 0, GARDEN_CAN_SPOUT_TILT + Math.PI]}
              scale={[0.09, 0.11, 0.09]}
              color={artPalette.sun}
            />
            <Box
              position={[0, 0.52, GARDEN_CAN_HANDLE_Z]}
              scale={[0.18, 0.32, GARDEN_CAN_HANDLE_DEPTH]}
              color={artPalette.waterDeep}
            />
          </group>

          {!gardenUnlocked && (
            <>
              <Box
                position={[GARDEN_GATE_BAR.x - gardenRect.x, 0.8, GARDEN_GATE_BAR.z - gardenRect.z]}
                scale={[GARDEN_GATE_BAR.hw * 2, 1.5, GARDEN_GATE_BAR.hd * 2]}
                color={artPalette.carrot}
              />
              {GARDEN_GATE_TRIM_BOXES.map((box, index) => (
                <GardenRail key={`gate-trim-${index}`} Box={Box} box={box} color={artPalette.ink} />
              ))}
              <GardenRail Box={Box} box={GARDEN_GATE_SIGN_BOX} color={artPalette.cream} />
              <GardenRail Box={Box} box={GARDEN_GATE_SIGN_STEM} color={artPalette.ink} />
              <Sphere
                position={toLocal(GARDEN_GATE_SIGN_DOT)}
                scale={[GARDEN_GATE_SIGN_DOT.size[0] / 2, GARDEN_GATE_SIGN_DOT.size[1] / 2, GARDEN_GATE_SIGN_DOT.size[2] / 2]}
                color={artPalette.ink}
              />
            </>
          )}

        </>
      )}
    </Merged>
    <LandmarkSign
      zone="garden"
      position={[GARDEN_ARCH_BOX.position[0] - gardenRect.x - GARDEN_ARCH_BOX.size[0] / 2 - 0.015, 2.68, 0]}
      rotation={[0, -Math.PI / 2, 0]}
      width={2.5}
      height={0.32}
    />
    <LandmarkSign
      zone="garden"
      position={[-4.05 - 0.085, 1.6, -3]}
      rotation={[0, -Math.PI / 2, 0]}
      width={0.82}
      height={0.38}
    />
    </>
  )
}

