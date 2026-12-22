import type { Chapter, FactoryStepId, SaveState, ZoneId } from '../types'
import type { CopyKey } from './copy.vi'

export type SchoolRoomId =
  | 'core'
  | 'rescue'
  | 'music'
  | 'race'
  | 'detective'
  | 'memory'

export type VeggieId =
  | 'carrot'
  | 'turmeric'
  | 'beetroot'
  | 'gac'
  | 'spinach'
  | 'sweetpotato'
  | 'cacao'
  | 'tomato'
  | 'cabbage'

export interface VeggieInfo {
  id: VeggieId
  nameViKey: CopyKey
  nameEnKey: CopyKey
  colorNameKey: CopyKey
  factKey: CopyKey
  swatch: string
  accent: string
  englishWord: string
}

export const VEGGIES: readonly VeggieInfo[] = [
  {
    id: 'carrot',
    nameViKey: 'veggie.carrot.vi',
    nameEnKey: 'veggie.carrot.en',
    colorNameKey: 'veggie.carrot.color',
    factKey: 'veggie.carrot.fact',
    swatch: '#DC7A3D',
    accent: '#F7D9BC',
    englishWord: 'carrot',
  },
  {
    id: 'turmeric',
    nameViKey: 'veggie.turmeric.vi',
    nameEnKey: 'veggie.turmeric.en',
    colorNameKey: 'veggie.turmeric.color',
    factKey: 'veggie.turmeric.fact',
    swatch: '#D9A434',
    accent: '#F6E8BA',
    englishWord: 'turmeric',
  },
  {
    id: 'beetroot',
    nameViKey: 'veggie.beetroot.vi',
    nameEnKey: 'veggie.beetroot.en',
    colorNameKey: 'veggie.beetroot.color',
    factKey: 'veggie.beetroot.fact',
    swatch: '#A83856',
    accent: '#F0C7D1',
    englishWord: 'beetroot',
  },
  {
    id: 'gac',
    nameViKey: 'veggie.gac.vi',
    nameEnKey: 'veggie.gac.en',
    colorNameKey: 'veggie.gac.color',
    factKey: 'veggie.gac.fact',
    swatch: '#CE4B34',
    accent: '#F4C9BC',
    englishWord: 'gac fruit',
  },
  {
    id: 'spinach',
    nameViKey: 'veggie.spinach.vi',
    nameEnKey: 'veggie.spinach.en',
    colorNameKey: 'veggie.spinach.color',
    factKey: 'veggie.spinach.fact',
    swatch: '#4C8F52',
    accent: '#CDE5CC',
    englishWord: 'spinach',
  },
  {
    id: 'sweetpotato',
    nameViKey: 'veggie.sweetpotato.vi',
    nameEnKey: 'veggie.sweetpotato.en',
    colorNameKey: 'veggie.sweetpotato.color',
    factKey: 'veggie.sweetpotato.fact',
    swatch: '#7B5A9E',
    accent: '#DFD2EC',
    englishWord: 'purple yam',
  },
  {
    id: 'cacao',
    nameViKey: 'veggie.cacao.vi',
    nameEnKey: 'veggie.cacao.en',
    colorNameKey: 'veggie.cacao.color',
    factKey: 'veggie.cacao.fact',
    swatch: '#7B4E34',
    accent: '#E6D1BF',
    englishWord: 'cacao',
  },
  {
    id: 'tomato',
    nameViKey: 'veggie.tomato.vi',
    nameEnKey: 'veggie.tomato.en',
    colorNameKey: 'veggie.tomato.color',
    factKey: 'veggie.tomato.fact',
    swatch: '#D4473A',
    accent: '#F5C7C1',
    englishWord: 'tomato',
  },
  {
    id: 'cabbage',
    nameViKey: 'veggie.cabbage.vi',
    nameEnKey: 'veggie.cabbage.en',
    colorNameKey: 'veggie.cabbage.color',
    factKey: 'veggie.cabbage.fact',
    swatch: '#6EA863',
    accent: '#D8EDD3',
    englishWord: 'cabbage',
  },
] as const

export function veggieById(id: VeggieId): VeggieInfo {
  return VEGGIES.find((item) => item.id === id) ?? VEGGIES[0]!
}

export interface SchoolRoomTab {
  id: SchoolRoomId
  labelKey: CopyKey
  accent: string
}

export const SCHOOL_ROOMS: readonly SchoolRoomTab[] = [
  { id: 'core', labelKey: 'school.room.core', accent: '#4CAF50' },
  { id: 'rescue', labelKey: 'school.room.rescue', accent: '#F58220' },
  { id: 'music', labelKey: 'school.room.music', accent: '#E84A8A' },
  { id: 'race', labelKey: 'school.room.race', accent: '#3B9EE8' },
  { id: 'detective', labelKey: 'school.room.detective', accent: '#9B5DE5' },
  { id: 'memory', labelKey: 'school.room.memory', accent: '#F2B705' },
] as const

// ── Veggie Music Room ───────────────────────────────────────────────────────
export interface MusicPrompt {
  id: string
  veggie: VeggieId
  lyricKey: CopyKey
  speechText: string
  noteFreq: number
}

export const VEGGIE_MUSIC_PROMPTS: readonly MusicPrompt[] = [
  { id: 'm1', veggie: 'turmeric', lyricKey: 'music.lyric.turmeric', speechText: 'Yellow like turmeric!', noteFreq: 523.25 },
  { id: 'm2', veggie: 'beetroot', lyricKey: 'music.lyric.beetroot', speechText: 'Red like beetroot!', noteFreq: 587.33 },
  { id: 'm3', veggie: 'carrot', lyricKey: 'music.lyric.carrot', speechText: 'Orange like carrot!', noteFreq: 659.25 },
  { id: 'm4', veggie: 'gac', lyricKey: 'music.lyric.gac', speechText: 'Crimson like gac!', noteFreq: 783.99 },
  { id: 'm5', veggie: 'spinach', lyricKey: 'music.lyric.spinach', speechText: 'Green like spinach!', noteFreq: 880.0 },
] as const

// ── Speed Race Room ─────────────────────────────────────────────────────────
export interface RaceQuestion {
  id: string
  promptKey: CopyKey
  veggie: VeggieId
  options: readonly { id: string; labelKey: CopyKey; swatch?: string }[]
  correctId: string
}

export const RACE_QUESTIONS: readonly RaceQuestion[] = [
  {
    id: 'r1',
    promptKey: 'race.q1',
    veggie: 'turmeric',
    correctId: 'turmeric',
    options: [
      { id: 'turmeric', labelKey: 'veggie.turmeric.en', swatch: '#F6B81A' },
      { id: 'carrot', labelKey: 'veggie.carrot.en', swatch: '#F58220' },
      { id: 'spinach', labelKey: 'veggie.spinach.en', swatch: '#3CA352' },
    ],
  },
  {
    id: 'r2',
    promptKey: 'race.q2',
    veggie: 'beetroot',
    correctId: 'beetroot',
    options: [
      { id: 'spinach', labelKey: 'veggie.spinach.color', swatch: '#3CA352' },
      { id: 'beetroot', labelKey: 'veggie.beetroot.color', swatch: '#D83B6C' },
      { id: 'turmeric', labelKey: 'veggie.turmeric.color', swatch: '#F6B81A' },
    ],
  },
  {
    id: 'r3',
    promptKey: 'race.q3',
    veggie: 'carrot',
    correctId: 'carrot',
    options: [
      { id: 'gac', labelKey: 'veggie.gac.vi', swatch: '#E6462E' },
      { id: 'beetroot', labelKey: 'veggie.beetroot.vi', swatch: '#D83B6C' },
      { id: 'carrot', labelKey: 'veggie.carrot.vi', swatch: '#F58220' },
    ],
  },
  {
    id: 'r4',
    promptKey: 'race.q4',
    veggie: 'spinach',
    correctId: 'spinach',
    options: [
      { id: 'spinach', labelKey: 'veggie.spinach.vi', swatch: '#3CA352' },
      { id: 'sweetpotato', labelKey: 'veggie.sweetpotato.vi', swatch: '#8B56C9' },
      { id: 'turmeric', labelKey: 'veggie.turmeric.vi', swatch: '#F6B81A' },
    ],
  },
  {
    id: 'r5',
    promptKey: 'race.q5',
    veggie: 'gac',
    correctId: 'gac',
    options: [
      { id: 'sweetpotato', labelKey: 'veggie.sweetpotato.color', swatch: '#8B56C9' },
      { id: 'gac', labelKey: 'veggie.gac.color', swatch: '#E6462E' },
      { id: 'spinach', labelKey: 'veggie.spinach.color', swatch: '#3CA352' },
    ],
  },
  {
    id: 'r6',
    promptKey: 'race.q6',
    veggie: 'beetroot',
    correctId: 'beetroot',
    options: [
      { id: 'beetroot', labelKey: 'veggie.beetroot.vi', swatch: '#D83B6C' },
      { id: 'turmeric', labelKey: 'veggie.turmeric.vi', swatch: '#F6B81A' },
      { id: 'carrot', labelKey: 'veggie.carrot.vi', swatch: '#F58220' },
    ],
  },
] as const

// ── Hidden Object Detective Room ────────────────────────────────────────────
export type DetectiveSceneId = 'garden' | 'kitchen'

export interface HiddenItem {
  id: string
  veggie: VeggieId
  /** Coordinates in the 640x360 scene viewBox. */
  x: number
  y: number
  scale: number
  rotate: number
}

export const DETECTIVE_SCENES: Record<DetectiveSceneId, readonly HiddenItem[]> = {
  garden: [
    { id: 'g-t1', veggie: 'turmeric', x: 96, y: 274, scale: 0.9, rotate: -18 },
    { id: 'g-t2', veggie: 'turmeric', x: 328, y: 298, scale: 0.85, rotate: 24 },
    { id: 'g-t3', veggie: 'turmeric', x: 548, y: 256, scale: 0.85, rotate: -12 },
    { id: 'g-g1', veggie: 'gac', x: 196, y: 128, scale: 0.92, rotate: 10 },
    { id: 'g-g2', veggie: 'gac', x: 462, y: 112, scale: 0.88, rotate: -14 },
    { id: 'g-b1', veggie: 'beetroot', x: 242, y: 272, scale: 0.9, rotate: 12 },
    { id: 'g-b2', veggie: 'beetroot', x: 432, y: 288, scale: 0.88, rotate: -15 },
  ],
  kitchen: [
    { id: 'k-t1', veggie: 'turmeric', x: 118, y: 246, scale: 0.88, rotate: -10 },
    { id: 'k-t2', veggie: 'turmeric', x: 356, y: 146, scale: 0.84, rotate: 18 },
    { id: 'k-t3', veggie: 'turmeric', x: 534, y: 282, scale: 0.9, rotate: -22 },
    { id: 'k-g1', veggie: 'gac', x: 224, y: 136, scale: 0.9, rotate: 8 },
    { id: 'k-g2', veggie: 'gac', x: 472, y: 224, scale: 0.92, rotate: -10 },
    { id: 'k-c1', veggie: 'carrot', x: 286, y: 272, scale: 0.92, rotate: 20 },
    { id: 'k-c2', veggie: 'carrot', x: 556, y: 142, scale: 0.86, rotate: -24 },
  ],
} as const

// ── Memory Game Room ────────────────────────────────────────────────────────
export type MemoryMode = 'english' | 'color'

export interface MemoryCard {
  id: string
  pairId: VeggieId
  kind: 'veggie' | 'english' | 'color'
  veggie: VeggieId
}

const MEMORY_VEGGIES: readonly VeggieId[] = ['beetroot', 'turmeric', 'gac', 'carrot', 'spinach', 'sweetpotato']

/** Deterministic-orderable deck builder; pass a seed for deterministic tests. */
export function buildMemoryDeck(mode: MemoryMode, seed = 1): MemoryCard[] {
  const cards: MemoryCard[] = []
  for (const veggie of MEMORY_VEGGIES) {
    cards.push({ id: `${veggie}-art`, pairId: veggie, kind: 'veggie', veggie })
    cards.push({ id: `${veggie}-${mode}`, pairId: veggie, kind: mode, veggie })
  }
  let state = Math.abs(Math.floor(seed)) % 2147483647 || 1
  for (let i = cards.length - 1; i > 0; i -= 1) {
    state = (state * 48271) % 2147483647
    const j = state % (i + 1)
    const tmp = cards[i]!
    cards[i] = cards[j]!
    cards[j] = tmp
  }
  return cards
}

export function isMemoryMatch(first: MemoryCard, second: MemoryCard): boolean {
  return first.id !== second.id && first.pairId === second.pairId
}

// ── Contextual Zone & Idle Hint Selectors ───────────────────────────────────
export function zoneHintKey(zone: ZoneId, unlocked: boolean): CopyKey | null {
  if (zone === 'plaza') return null
  if (!unlocked) return 'hint.zone.locked'
  switch (zone) {
    case 'school':
      return 'hint.zone.school'
    case 'garden':
      return 'hint.zone.garden'
    case 'factory':
      return 'hint.zone.factory'
    case 'studio':
      return 'hint.zone.studio'
    case 'gallery':
      return 'hint.zone.gallery'
  }
}

export function idleHintKey(save: SaveState, nextFactoryStep: FactoryStepId | null): CopyKey {
  const chapter: Chapter = save.quest.chapter
  if (chapter === 'intro') return 'hint.idle.intro'
  if (chapter === 'school') return 'hint.idle.school'
  if (chapter === 'garden') {
    if (!save.inventory.planted) return 'hint.idle.garden.plant'
    if (save.inventory.waterings < 3) return 'hint.idle.garden.water'
    return 'hint.idle.garden.harvest'
  }
  if (chapter === 'factory') {
    if (save.world.sceneId !== 'factory') return 'hint.idle.factory.enter'
    return nextFactoryStep === 'mix' ? 'hint.idle.factory.mix' : 'hint.idle.factory.station'
  }
  if (chapter === 'studio') return 'hint.idle.studio'
  if (chapter === 'gallery') return 'hint.idle.gallery'
  return 'hint.idle.complete'
}

// ── Play Together 4 Icon Classrooms ─────────────────────────────────────────
export type HallwayClassId = 'paint' | 'puzzle' | 'rhythm' | 'english'

export interface HallwayClassroom {
  id: HallwayClassId
  labelKey: CopyKey
  accent: string
  doorX: number
}

export const PLAY_TOGETHER_CLASSES: readonly HallwayClassroom[] = [
  { id: 'paint', labelKey: 'school.class.paint', accent: '#D87A4A', doorX: 14 },
  { id: 'puzzle', labelKey: 'school.class.puzzle', accent: '#6CA86B', doorX: 38 },
  { id: 'rhythm', labelKey: 'school.class.rhythm', accent: '#C86478', doorX: 62 },
  { id: 'english', labelKey: 'school.class.english', accent: '#5E9AC0', doorX: 86 },
] as const

// ── 4 Visual Left-to-Right Factory Stages ───────────────────────────────────
export interface FactoryFourStage {
  index: 0 | 1 | 2 | 3
  id: 'crush' | 'cook' | 'pour' | 'cool'
  labelKey: CopyKey
  accent: string
}

export const FACTORY_FOUR_STAGES: readonly FactoryFourStage[] = [
  { index: 0, id: 'crush', labelKey: 'factory.four.1', accent: '#D87A4A' },
  { index: 1, id: 'cook', labelKey: 'factory.four.2', accent: '#D9A434' },
  { index: 2, id: 'pour', labelKey: 'factory.four.3', accent: '#C85C6F' },
  { index: 3, id: 'cool', labelKey: 'factory.four.4', accent: '#5E9AC0' },
] as const

/** Maps the 8 durable factory steps cleanly into the 4 left-to-right visual stages. */
export function factoryFourStageIndex(stepsDoneCount: number): 0 | 1 | 2 | 3 | 4 {
  if (stepsDoneCount < 5) return 0
  if (stepsDoneCount === 5) return 1
  if (stepsDoneCount === 6) return 2
  if (stepsDoneCount === 7) return 3
  return 4
}

// ── Priority 2: Walkable 3D School Interior (4 Furnished Classrooms) ────────
export type SchoolInteriorRoomId = 'color' | 'veggie' | 'eco' | 'lab'

export interface SchoolInteriorRoom {
  id: SchoolInteriorRoomId
  labelKey: CopyKey
  accent: string
  /** Interact anchor inside the 16x12 m walkable 3D School interior. */
  x: number
  z: number
}

export const SCHOOL_INTERIOR_ROOMS: readonly SchoolInteriorRoom[] = [
  { id: 'color', labelKey: 'school.room3d.color', accent: '#D87A4A', x: -4.2, z: -2.8 },
  { id: 'veggie', labelKey: 'school.room3d.veggie', accent: '#6CA86B', x: 4.2, z: -2.8 },
  { id: 'eco', labelKey: 'school.room3d.eco', accent: '#5E9AC0', x: -4.2, z: 2.2 },
  { id: 'lab', labelKey: 'school.room3d.lab', accent: '#D9A434', x: 4.2, z: 2.2 },
] as const

export type WasteBinId = 'organic' | 'recycle' | 'other'

export interface EcoWasteItem {
  id: string
  labelKey: CopyKey
  bin: WasteBinId
  emoji: string
}

export const ECO_WASTE_ITEMS: readonly EcoWasteItem[] = [
  { id: 'carrot-peel', labelKey: 'school.eco.item.carrotPeel', bin: 'organic', emoji: '🥕' },
  { id: 'leaves', labelKey: 'school.eco.item.leaves', bin: 'organic', emoji: '🍃' },
  { id: 'bottle', labelKey: 'school.eco.item.bottle', bin: 'recycle', emoji: '🧴' },
  { id: 'paper-box', labelKey: 'school.eco.item.paperBox', bin: 'recycle', emoji: '📦' },
  { id: 'battery', labelKey: 'school.eco.item.battery', bin: 'other', emoji: '🔋' },
  { id: 'wrapper', labelKey: 'school.eco.item.wrapper', bin: 'other', emoji: '🍬' },
] as const

// ── Priority 3: 6-Zone Crayon Factory + Adult Supervision Safety ────────────
export interface FactorySixZone {
  index: 0 | 1 | 2 | 3 | 4 | 5
  id: 'receive' | 'prep' | 'color' | 'mix' | 'mold' | 'pack'
  labelKey: CopyKey
  accent: string
  adultSupervision: boolean
}

export const FACTORY_SIX_ZONES: readonly FactorySixZone[] = [
  { index: 0, id: 'receive', labelKey: 'factory.six.1', accent: '#6CA86B', adultSupervision: false },
  { index: 1, id: 'prep', labelKey: 'factory.six.2', accent: '#5E9AC0', adultSupervision: true },
  { index: 2, id: 'color', labelKey: 'factory.six.3', accent: '#D87A4A', adultSupervision: true },
  { index: 3, id: 'mix', labelKey: 'factory.six.4', accent: '#D9A434', adultSupervision: true },
  { index: 4, id: 'mold', labelKey: 'factory.six.5', accent: '#C86478', adultSupervision: true },
  { index: 5, id: 'pack', labelKey: 'factory.six.6', accent: '#7B4E34', adultSupervision: false },
] as const

/** Steps involving blades, high heat, or hot molten wax require adult supervision. */
export function isAdultSupervisedFactoryStep(step: FactoryStepId | null): boolean {
  return step === 'cut' || step === 'dry' || step === 'mix' || step === 'pour'
}

/** Maps the 8 durable factory steps cleanly onto the 6 factory zones. */
export function factorySixZoneIndex(stepsDoneCount: number): 0 | 1 | 2 | 3 | 4 | 5 | 6 {
  if (stepsDoneCount === 0) return 0
  if (stepsDoneCount <= 2) return 1
  if (stepsDoneCount <= 4) return 2
  if (stepsDoneCount === 5) return 3
  if (stepsDoneCount === 6) return 4
  if (stepsDoneCount === 7) return 5
  return 6
}
