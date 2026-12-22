import { expect, it } from 'vitest'
import { COPY } from '../../../src/game/data/copy.vi'
import {
  buildMemoryDeck,
  DETECTIVE_SCENES,
  ECO_WASTE_ITEMS,
  FACTORY_FOUR_STAGES,
  FACTORY_SIX_ZONES,
  factoryFourStageIndex,
  factorySixZoneIndex,
  idleHintKey,
  isAdultSupervisedFactoryStep,
  isMemoryMatch,
  PLAY_TOGETHER_CLASSES,
  RACE_QUESTIONS,
  SCHOOL_INTERIOR_ROOMS,
  SCHOOL_ROOMS,
  VEGGIE_MUSIC_PROMPTS,
  VEGGIES,
  veggieById,
  zoneHintKey,
} from '../../../src/game/data/schoolRooms'
import { initialSave } from '../../../src/game/initial'

it('resolves every veggie id and falls back safely', () => {
  for (const veggie of VEGGIES) {
    expect(veggieById(veggie.id)).toEqual(veggie)
    expect(COPY[veggie.nameViKey]).toBeTruthy()
    expect(COPY[veggie.nameEnKey]).toBeTruthy()
    expect(COPY[veggie.colorNameKey]).toBeTruthy()
    expect(COPY[veggie.factKey]).toBeTruthy()
  }
  expect(veggieById('unknown' as never)).toEqual(VEGGIES[0])
})

it('builds deterministic paired memory decks and matches pairs accurately', () => {
  const englishDeck = buildMemoryDeck('english', 42)
  const colorDeck = buildMemoryDeck('color', 42)
  expect(englishDeck).toHaveLength(12)
  expect(colorDeck).toHaveLength(12)
  expect(buildMemoryDeck('english', 42)).toEqual(englishDeck)
  expect(buildMemoryDeck('english', 0)).toHaveLength(12)

  const carrotArt = englishDeck.find((c) => c.id === 'carrot-art')!
  const carrotEn = englishDeck.find((c) => c.id === 'carrot-english')!
  const gacEn = englishDeck.find((c) => c.id === 'gac-english')!
  expect(isMemoryMatch(carrotArt, carrotEn)).toBe(true)
  expect(isMemoryMatch(carrotArt, carrotArt)).toBe(false)
  expect(isMemoryMatch(carrotArt, gacEn)).toBe(false)
})

it('provides valid copy keys for all rooms, music prompts, race questions, and detective scenes', () => {
  expect(SCHOOL_ROOMS).toHaveLength(6)
  for (const room of SCHOOL_ROOMS) expect(COPY[room.labelKey]).toBeTruthy()
  for (const prompt of VEGGIE_MUSIC_PROMPTS) expect(COPY[prompt.lyricKey]).toBeTruthy()
  for (const question of RACE_QUESTIONS) {
    expect(COPY[question.promptKey]).toBeTruthy()
    expect(question.options.some((o) => o.id === question.correctId)).toBe(true)
  }
  expect(DETECTIVE_SCENES.garden.length).toBeGreaterThanOrEqual(7)
  expect(DETECTIVE_SCENES.kitchen.length).toBeGreaterThanOrEqual(7)
})

it('selects zone arrival hints for every zone and lock state', () => {
  expect(zoneHintKey('plaza', true)).toBeNull()
  expect(zoneHintKey('garden', false)).toBe('hint.zone.locked')
  expect(zoneHintKey('school', true)).toBe('hint.zone.school')
  expect(zoneHintKey('garden', true)).toBe('hint.zone.garden')
  expect(zoneHintKey('factory', true)).toBe('hint.zone.factory')
  expect(zoneHintKey('studio', true)).toBe('hint.zone.studio')
  expect(zoneHintKey('gallery', true)).toBe('hint.zone.gallery')
})

it('selects chapter- and step-aware idle hints across the full journey', () => {
  const base = initialSave()
  expect(idleHintKey(base, null)).toBe('hint.idle.intro')
  expect(idleHintKey({ ...base, quest: { chapter: 'school' } }, null)).toBe('hint.idle.school')
  expect(idleHintKey({ ...base, quest: { chapter: 'garden' } }, null)).toBe('hint.idle.garden.plant')
  expect(idleHintKey({
    ...base,
    quest: { chapter: 'garden' },
    inventory: { ...base.inventory, planted: true, waterings: 1 },
  }, null)).toBe('hint.idle.garden.water')
  expect(idleHintKey({
    ...base,
    quest: { chapter: 'garden' },
    inventory: { ...base.inventory, planted: true, waterings: 3 },
  }, null)).toBe('hint.idle.garden.harvest')
  expect(idleHintKey({ ...base, quest: { chapter: 'factory' } }, 'receive')).toBe('hint.idle.factory.enter')
  expect(idleHintKey({
    ...base,
    quest: { chapter: 'factory' },
    world: { ...base.world, sceneId: 'factory' },
  }, 'wash')).toBe('hint.idle.factory.station')
  expect(idleHintKey({
    ...base,
    quest: { chapter: 'factory' },
    world: { ...base.world, sceneId: 'factory' },
  }, 'mix')).toBe('hint.idle.factory.mix')
  expect(idleHintKey({ ...base, quest: { chapter: 'studio' } }, null)).toBe('hint.idle.studio')
  expect(idleHintKey({ ...base, quest: { chapter: 'gallery' } }, null)).toBe('hint.idle.gallery')
  expect(idleHintKey({ ...base, quest: { chapter: 'complete' } }, null)).toBe('hint.idle.complete')
})

it('maps 8 durable factory steps cleanly onto the 4 left-to-right visual stages and 4 Play Together classrooms', () => {
  expect(FACTORY_FOUR_STAGES).toHaveLength(4)
  for (const stage of FACTORY_FOUR_STAGES) expect(COPY[stage.labelKey]).toBeTruthy()
  expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(factoryFourStageIndex)).toEqual([0, 0, 0, 0, 0, 1, 2, 3, 4])

  expect(PLAY_TOGETHER_CLASSES).toHaveLength(4)
  for (const room of PLAY_TOGETHER_CLASSES) expect(COPY[room.labelKey]).toBeTruthy()
  expect(veggieById('cacao').englishWord).toBe('cacao')
  expect(veggieById('tomato').englishWord).toBe('tomato')
  expect(veggieById('cabbage').englishWord).toBe('cabbage')

  expect(SCHOOL_INTERIOR_ROOMS).toHaveLength(4)
  for (const room of SCHOOL_INTERIOR_ROOMS) expect(COPY[room.labelKey]).toBeTruthy()
  expect(ECO_WASTE_ITEMS).toHaveLength(6)
  for (const item of ECO_WASTE_ITEMS) expect(COPY[item.labelKey]).toBeTruthy()

  expect(FACTORY_SIX_ZONES).toHaveLength(6)
  for (const zone of FACTORY_SIX_ZONES) expect(COPY[zone.labelKey]).toBeTruthy()
  expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(factorySixZoneIndex)).toEqual([0, 1, 1, 2, 2, 3, 4, 5, 6])
  expect(isAdultSupervisedFactoryStep('cut')).toBe(true)
  expect(isAdultSupervisedFactoryStep('dry')).toBe(true)
  expect(isAdultSupervisedFactoryStep('mix')).toBe(true)
  expect(isAdultSupervisedFactoryStep('pour')).toBe(true)
  expect(isAdultSupervisedFactoryStep('receive')).toBe(false)
  expect(isAdultSupervisedFactoryStep('pack')).toBe(false)
})
