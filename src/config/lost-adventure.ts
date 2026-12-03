/**
 * The walk that begins where the path runs out: the little text adventure
 * behind the 404 page.
 *
 * The scenes are plain data, so the wood can be widened without touching a
 * single component. To add a scene:
 *
 * 1. Give it an `id` of its own and a list of choices, and point the choices
 *    at other scenes with `to`.
 * 2. Write its words in the translation files, under these paths:
 *
 *    - `notFound.game.scenes.<sceneId>.title`
 *    - `notFound.game.scenes.<sceneId>.text`
 *    - `notFound.game.scenes.<sceneId>.choices.<choiceId>`
 *    - `notFound.game.scenes.<sceneId>.outcomes.<choiceId>` (optional)
 *    - `notFound.game.items.<itemId>`
 *
 * A choice may put things in the bag (`gives`), take them out again
 * (`takes`), raise a flag (`sets`) or lower one (`clears`). A choice marked
 * `once` is offered a single time. A choice that needs something first says
 * so with `requiresItems` or `requiresFlags`, and one that finishes the walk
 * says so with `ends`.
 */

export interface AdventureChoice {
  /** The id of the choice, unique within its scene. */
  id: string
  /** The scene this choice leads to. */
  to?: string
  /** The choice is offered a single time. */
  once?: boolean
  /** The things the choice puts into the bag. */
  gives?: string[]
  /** The things the choice takes out of the bag. */
  takes?: string[]
  /** The flags the choice raises. */
  sets?: string[]
  /** The flags the choice lowers. */
  clears?: string[]
  /** The choice is only offered when the bag holds all of these. */
  requiresItems?: string[]
  /** The choice is only offered when all of these flags are raised. */
  requiresFlags?: string[]
  /** Taking this choice finishes the walk. */
  ends?: boolean
}

export interface AdventureScene {
  /** The id of the scene, unique within the adventure. */
  id: string
  /** The choices on offer in this scene. */
  choices: AdventureChoice[]
}

export interface LostAdventure {
  /** The scene the walk begins in. */
  start: string
  /** The things that can be carried. */
  items: string[]
  /** Every scene in the wood. */
  scenes: AdventureScene[]
}

export const lostAdventure: LostAdventure = {
  start: 'deadPath',

  items: ['stone'],

  scenes: [
    {
      id: 'deadPath',
      choices: [
        {
          id: 'marker',
          once: true,
          sets: ['readMarker'],
        },
        {
          id: 'stone',
          once: true,
          gives: ['stone'],
        },
        {
          id: 'lantern',
          once: true,
          requiresItems: ['stone'],
          sets: ['lanternLit'],
        },
        {
          id: 'west',
          to: 'fernGlen',
        },
      ],
    },
    {
      id: 'fernGlen',
      choices: [
        {
          id: 'cross',
          to: 'bellHollow',
        },
        {
          id: 'listen',
          sets: ['heardBell'],
        },
        {
          id: 'back',
          to: 'deadPath',
        },
      ],
    },
    {
      id: 'bellHollow',
      choices: [
        {
          id: 'ring',
          requiresItems: ['stone'],
          ends: true,
        },
        {
          id: 'cradle',
          once: true,
        },
        {
          id: 'climb',
        },
        {
          id: 'south',
          to: 'fernGlen',
        },
      ],
    },
  ],
}

/** Where the words of the adventure live in the translation files. */
export const adventureKeys = {
  /** The name of a scene. */
  sceneTitle: (sceneId: string) => `notFound.game.scenes.${sceneId}.title`,
  /** The description of a scene. */
  sceneText: (sceneId: string) => `notFound.game.scenes.${sceneId}.text`,
  /** The text on a choice's button. */
  choice: (sceneId: string, choiceId: string) =>
    `notFound.game.scenes.${sceneId}.choices.${choiceId}`,
  /** What a choice prints when it is taken. */
  outcome: (sceneId: string, choiceId: string) =>
    `notFound.game.scenes.${sceneId}.outcomes.${choiceId}`,
  /** The name of a thing in the bag. */
  item: (itemId: string) => `notFound.game.items.${itemId}`,
}
