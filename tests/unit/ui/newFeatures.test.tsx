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
import { clearTouchMove, mergeInputFrames, readTouchInput, setTouchMove } from '../../../src/lib/touchInput'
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

it('switches across all interactive classroom rooms in SchoolPanel', async () => {
  useGame.setState({ state: { ...initialSave(), player: { name: 'An', preset: 0 }, quest: { chapter: 'school' } } })
  useSession.getState().openPanel('school')
  await act(async () => root.render(<PanelHost />))

  const clickTab = (label: string) => {
    const tab = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
      .find((el) => el.textContent?.trim() === label)
    if (!tab) throw new Error(`Missing tab ${label}`)
    act(() => tab.click())
  }

  clickTab(COPY['school.room.rescue'])
  expect(container.textContent).toContain(COPY['rescue.scene1.title'])

  clickTab(COPY['school.room.music'])
  expect(container.textContent).toContain(COPY['music.start'])

  clickTab(COPY['school.room.race'])
  expect(container.textContent).toContain(COPY['race.q1'])

  clickTab(COPY['school.room.detective'])
  expect(container.querySelectorAll('.detective-item-btn').length).toBeGreaterThanOrEqual(7)

  clickTab(COPY['school.room.memory'])
  expect(container.querySelectorAll('.memory-card')).toHaveLength(12)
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
