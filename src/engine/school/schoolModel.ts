import type { WorldModel } from '../collision/modelTypes'

export const SCHOOL_INTERIOR_BOUNDS = {
  minX: -7.4,
  maxX: 7.4,
  minZ: -5.4,
  maxZ: 5.4,
} as const

export const SCHOOL_INTERIOR_SPAWN = {
  x: 0,
  y: 0,
  z: 4.1,
  yaw: Math.PI,
} as const

export const SCHOOL_INTERIOR_EXIT = {
  x: 0,
  z: 5.05,
} as const

/** Walkable 3D collision model for the 16x12m School interior building. */
export const SCHOOL_INTERIOR_MODEL: WorldModel = {
  scene: 'factory',
  bounds: SCHOOL_INTERIOR_BOUNDS,
  solids: [
    {
      id: 'school.color.table',
      shape: { kind: 'box', x: -5.6, z: -3.9, hw: 1.1, hd: 0.55 },
      bottom: 0,
      top: 0.9,
      camera: false,
      category: 'prop',
    },
    {
      id: 'school.veggie.table',
      shape: { kind: 'box', x: 5.6, z: -3.9, hw: 1.1, hd: 0.55 },
      bottom: 0,
      top: 0.9,
      camera: false,
      category: 'prop',
    },
    {
      id: 'school.eco.bins',
      shape: { kind: 'box', x: -5.6, z: 3.3, hw: 1.1, hd: 0.5 },
      bottom: 0,
      top: 0.9,
      camera: false,
      category: 'prop',
    },
    {
      id: 'school.lab.bench',
      shape: { kind: 'box', x: 5.6, z: 3.3, hw: 1.1, hd: 0.55 },
      bottom: 0,
      top: 0.9,
      camera: false,
      category: 'prop',
    },
  ],
  surfaces: [],
  cameraVolumes: [],
  interactionClearances: [],
}
