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
  title: string
  description: string
  symbol: OfferingSymbolName
}

/**
 * The places and diversions beyond the main stage.
 */
export const offerings: Offering[] = [
  {
    title: 'Relax Oases',
    description: 'Cozy sofas scattered everywhere, the perfect spot to unwind.',
    symbol: 'relax-oasis',
  },
  {
    title: 'The Great Bonfire',
    description:
      'The massive bonfire in front of the stage forms the pulsing heart of the festival.',
    symbol: 'bonfire',
  },
  {
    title: 'Gaming Area',
    description:
      'A tent offering board games and organized gaming sessions for all.',
    symbol: 'gaming',
  },
  {
    title: 'Medieval Tavern',
    description:
      'An authentic pub, straight out of the Middle Ages, open to all kinds of scoundrels.',
    symbol: 'tavern',
  },
  {
    title: 'Workshops',
    description:
      'From dancing to a port wine breakfast, learn new skills and crafts.',
    symbol: 'workshops',
  },
  {
    title: 'Creative Oasis',
    description:
      'A tent for painting, drawing and letting your inner artist run wild.',
    symbol: 'creative',
  },
  {
    title: 'Lake & Sauna',
    description:
      'A refreshing swimming lake with a small sauna, ideal for switching off.',
    symbol: 'lake-sauna',
  },
  {
    title: 'Quiz & Adventure',
    description:
      'Test your knowledge at the pub quiz or dive into P&P adventures.',
    symbol: 'quiz-adventure',
  },
]
