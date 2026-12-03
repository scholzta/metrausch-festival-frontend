import { useCallback, useMemo, useReducer } from 'react'

import {
  adventureKeys,
  lostAdventure,
  type AdventureChoice,
  type AdventureScene,
} from '@/config/lost-adventure'

/** The kinds of line that can appear in the scrollback. */
export type AdventureLogKind = 'command' | 'story' | 'system'

export interface AdventureLogLine {
  kind: AdventureLogKind
  /** The key of the text in the translation files. */
  key: string
}

export interface AdventureState {
  /** The scene the walker stands in. */
  sceneId: string
  /** The things in the bag. */
  items: string[]
  /** What has happened along the way. */
  flags: string[]
  /** The choices already taken, as `sceneId/choiceId`. */
  taken: string[]
  /** The scrollback above the scene. */
  log: AdventureLogLine[]
  /** How many commands have been given. */
  steps: number
  /** Whether the walk is over. */
  ended: boolean
}

export type AdventureAction =
  { type: 'choose'; choiceId: string } | { type: 'restart' }

/** Where a choice is remembered, so that it is not offered twice. */
function choiceRef(sceneId: string, choiceId: string) {
  return `${sceneId}/${choiceId}`
}

function findScene(sceneId: string): AdventureScene | undefined {
  return lostAdventure.scenes.find((scene) => scene.id === sceneId)
}

function initialState(): AdventureState {
  return {
    sceneId: lostAdventure.start,
    items: [],
    flags: [],
    taken: [],
    log: [{ kind: 'system', key: 'notFound.game.welcome' }],
    steps: 0,
    ended: false,
  }
}

/** Whether a choice is on offer in the state the walker is in. */
function isAvailable(choice: AdventureChoice, state: AdventureState): boolean {
  if (
    choice.once &&
    state.taken.includes(choiceRef(state.sceneId, choice.id))
  ) {
    return false
  }
  if (choice.requiresItems?.some((item) => !state.items.includes(item))) {
    return false
  }
  if (choice.requiresFlags?.some((flag) => !state.flags.includes(flag))) {
    return false
  }
  return true
}

/** The game itself: one step of the walk, given a command. */
export function reduce(
  state: AdventureState,
  action: AdventureAction,
): AdventureState {
  if (action.type === 'restart') return initialState()

  const scene = findScene(state.sceneId)
  if (!scene) return state

  const choice = scene.choices.find((entry) => entry.id === action.choiceId)
  if (!choice || !isAvailable(choice, state)) return state

  const items = state.items.filter((item) => !choice.takes?.includes(item))
  for (const item of choice.gives ?? []) {
    if (!items.includes(item)) items.push(item)
  }

  const flags = state.flags.filter((flag) => !choice.clears?.includes(flag))
  for (const flag of choice.sets ?? []) {
    if (!flags.includes(flag)) flags.push(flag)
  }

  const log = [
    ...state.log,
    {
      kind: 'command' as const,
      key: adventureKeys.choice(scene.id, choice.id),
    },
    { kind: 'story' as const, key: adventureKeys.outcome(scene.id, choice.id) },
  ]

  const target = choice.to ? findScene(choice.to) : undefined

  return {
    ...state,
    items,
    flags,
    taken: [...state.taken, choiceRef(scene.id, choice.id)],
    log,
    steps: state.steps + 1,
    ended: state.ended || Boolean(choice.ends),
    sceneId: target ? target.id : state.sceneId,
  }
}

/**
 * The walk itself: the scene the walker stands in, the choices on offer
 * there, and the scrollback of what has been done.
 */
export function useLostAdventure() {
  const [state, dispatch] = useReducer(reduce, undefined, initialState)

  const scene = useMemo(
    () => findScene(state.sceneId) ?? findScene(lostAdventure.start),
    [state.sceneId],
  )

  const choices = useMemo(
    () => scene?.choices.filter((choice) => isAvailable(choice, state)) ?? [],
    [scene, state],
  )

  const choose = useCallback(
    (choiceId: string) => dispatch({ type: 'choose', choiceId }),
    [],
  )

  const restart = useCallback(() => dispatch({ type: 'restart' }), [])

  return { state, scene, choices, choose, restart }
}
