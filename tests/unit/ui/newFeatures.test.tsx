// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { PanelHost } from '../../../src/app/PanelHost'
import { COPY } from '../../../src/game/data/copy.vi'
import { initialSave } from '../../../src/game/initial'
import { useSession } from '../../../src/game/session'
import { useGame } from '../../../src/game/store'
import { isBgmEnabled, setBgmEnabled, stopBgmForTests } from '../../../src/lib/bgm'
import { mapRotatedDelta, syncAutoLandscape } from '../../../src/lib/landscapeLock'
import { clearTouchMove, mergeInputFrames, readTouchInput, setTouchMove } from '../../../src/lib/touchInput'
import { FactoryFourStages } from '../../../src/ui/hud/FactoryFourStages'
import { RotatePhonePrompt } from '../../../src/ui/hud/RotatePhonePrompt'
import { ZoneGuideHint } from '../../../src/ui/hud/ZoneGuideHint'

let container: HTMLDivElement
let root: Root

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  useGame.getState().reset()
  useSession.setState(useSession.getInitialState(), true)
  clearTouchMove()
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
})

afterEach(async () => {
  await act(async () => root.unmount())
  container.remove()
  clearTouchMove()
  stopBgmForTests()
  useGame.getState().reset()
  useSession.setState(useSession.getInitialState(), true)
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it('clamps and merges touch joystick input with keyboard input', () => {
  setTouchMove(2, -0.5, true)
  expect(readTouchInput()).toEqual({ moveX: 1, moveZ: -0.5, run: true })
  expect(mergeInputFrames({ moveX: -0.4, moveZ: 1, run: false }, readTouchInput())).toEqual({
    moveX: 0.6,
    moveZ: 0.5,
    run: true,
  })
  clearTouchMove()
  expect(readTouchInput()).toEqual({ moveX: 0, moveZ: 0, run: false })
})

it('persists background music preference cleanly without altering SaveState', () => {
  setBgmEnabled(false)
  expect(isBgmEnabled()).toBe(false)
  setBgmEnabled(true)
  expect(isBgmEnabled()).toBe(true)
  expect(localStorage.getItem('ecocrayon-save')).toBeNull()
})

it('walks through the Play Together school hallway into all 4 icon-signed classrooms', async () => {
  useGame.setState({ state: { ...initialSave(), player: { name: 'An', preset: 0 }, quest: { chapter: 'school' } } })
  useSession.getState().openPanel('school')
  await act(async () => root.render(<PanelHost />))

  const clickDoor = (label: string) => {
    const door = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
      .find((el) => el.getAttribute('aria-label') === label)
    if (!door) throw new Error(`Missing classroom door ${label}`)
    act(() => door.click())
  }

  expect(container.querySelector('.school-hallway')).not.toBeNull()
  expect(container.querySelectorAll('.hallway-door')).toHaveLength(4)

  // Paint & Color classroom
  clickDoor(COPY['school.class.paint'])
  expect(container.querySelector('.paint-coloring-svg')).not.toBeNull()

  // Puzzle & Memory classroom
  clickDoor(COPY['school.class.puzzle'])
  expect(container.querySelectorAll('.memory-card')).toHaveLength(12)

  // Color Rhythm Dance classroom
  clickDoor(COPY['school.class.rhythm'])
  expect(container.querySelectorAll('.rhythm-pad')).toHaveLength(5)

  // English Audio classroom (only 1 English class)
  clickDoor(COPY['school.class.english'])
  expect(container.querySelector('.english-speaker-btn')).not.toBeNull()
})

it('renders the 6-zone factory workflow bar with adult safety badge inside the factory', async () => {
  const base = initialSave()
  useGame.setState({
    state: {
      ...base,
      player: { name: 'An', preset: 0 },
      world: { ...base.world, sceneId: 'factory' },
      progress: { ...base.progress, factoryStepsDone: ['receive', 'wash', 'cut', 'dry', 'grind'] },
      rewards: { ...base.rewards, awarded: ['item.carrot'] },
    },
  })
  await act(async () => root.render(<FactoryFourStages />))
  const stages = container.querySelectorAll('.factory-four-step')
  expect(stages).toHaveLength(6)
  expect(stages[0]?.classList.contains('is-done')).toBe(true)
  expect(stages[3]?.classList.contains('is-current')).toBe(true)
  expect(container.textContent).toContain(COPY['factory.safety.adult'])
})

it('opens and exits the walkable 3D school interior session cleanly', () => {
  useSession.getState().enterSchoolInterior()
  expect(useSession.getState().inSchoolInterior).toBe(true)
  useSession.getState().openSchoolRoom('eco')
  expect(useSession.getState().activeSchoolRoom).toBe('eco')
  expect(useSession.getState().panel).toBe('school')
  useSession.getState().exitSchoolInterior()
  expect(useSession.getState().inSchoolInterior).toBe(false)
})

it('renders the portrait rotate-phone icon prompt and lets the user dismiss it', async () => {
  await act(async () => root.render(<RotatePhonePrompt />))
  expect(container.querySelector('.rotate-phone-overlay')).not.toBeNull()
  act(() => container.querySelector<HTMLButtonElement>('.rotate-phone-dismiss')?.click())
  expect(container.querySelector('.rotate-phone-overlay')).toBeNull()
})

it('remaps pointer deltas cleanly and activates auto-landscape on portrait touch phones', () => {
  expect(mapRotatedDelta(10, -20, false)).toEqual({ dx: 10, dy: -20 })
  expect(mapRotatedDelta(10, -20, true)).toEqual({ dx: -20, dy: -10 })
  expect(syncAutoLandscape()).toBe(false)

  vi.stubGlobal('navigator', { maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)' })
  vi.stubGlobal('innerWidth', 390)
  vi.stubGlobal('innerHeight', 844)
  expect(syncAutoLandscape()).toBe(true)
  expect(document.documentElement.dataset.autoLandscape).toBe('true')
  expect(document.documentElement.dataset.touchMobile).toBe('true')
  expect(document.documentElement.style.getPropertyValue('--vp-w')).toBe('390px')
  expect(document.documentElement.style.getPropertyValue('--vp-h')).toBe('844px')

  // Restores cleanly when rotated horizontally
  vi.stubGlobal('innerWidth', 844)
  vi.stubGlobal('innerHeight', 390)
  expect(syncAutoLandscape()).toBe(false)
  expect(document.documentElement.dataset.autoLandscape).toBeUndefined()
  delete document.documentElement.dataset.touchMobile
})

it('shows zone arrival hint and idle hint after inactivity', async () => {
  vi.useFakeTimers()
  useGame.setState({ state: { ...initialSave(), player: { name: 'An', preset: 0 }, quest: { chapter: 'school' } } })
  await act(async () => root.render(<ZoneGuideHint tutorialOpen={false} />))

  act(() => useSession.getState().setNearbyZone('school'))
  expect(container.textContent).toContain(COPY['hint.zone.school'])

  act(() => { vi.advanceTimersByTime(17000) })
  expect(container.textContent).toContain(COPY['hint.idle.school'])
})
