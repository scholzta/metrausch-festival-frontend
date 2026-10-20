export type OfferingSymbolName =
  | 'relax-oasis'
  | 'bonfire'
  | 'gaming'
  | 'tavern'
  | 'workshops'
  | 'creative'
  | 'lake-sauna'
  | 'quiz-adventure'

export interface Offering {
  /** The key of the name in the translation files. */
  titleKey: string
  /** The key of the description in the translation files. */
  descriptionKey: string
  symbol: OfferingSymbolName
}

/**
 * The places and diversions beyond the main stage.
 */
export const offerings: Offering[] = [
  {
    titleKey: 'offerings.relaxOasis.title',
    descriptionKey: 'offerings.relaxOasis.description',
    symbol: 'relax-oasis',
  },
  {
    titleKey: 'offerings.greatBonfire.title',
    descriptionKey: 'offerings.greatBonfire.description',
    symbol: 'bonfire',
  },
  {
    titleKey: 'offerings.gamingArea.title',
    descriptionKey: 'offerings.gamingArea.description',
    symbol: 'gaming',
  },
  {
    titleKey: 'offerings.medievalTavern.title',
    descriptionKey: 'offerings.medievalTavern.description',
    symbol: 'tavern',
  },
  {
    titleKey: 'offerings.workshops.title',
    descriptionKey: 'offerings.workshops.description',
    symbol: 'workshops',
  },
  {
    titleKey: 'offerings.creativeOasis.title',
    descriptionKey: 'offerings.creativeOasis.description',
    symbol: 'creative',
  },
  {
    titleKey: 'offerings.lakeSauna.title',
    descriptionKey: 'offerings.lakeSauna.description',
    symbol: 'lake-sauna',
  },
  {
    titleKey: 'offerings.quizAdventure.title',
    descriptionKey: 'offerings.quizAdventure.description',
    symbol: 'quiz-adventure',
  },
]
