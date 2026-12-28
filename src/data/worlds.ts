export type WorldId = 'forest' | 'ocean' | 'candy' | 'volcano' | 'space'
export type BuddyId = 'kon' | 'tako' | 'mochi' | 'doron' | 'tsuki'

export interface World {
  id: WorldId
  name: string
  japanese: string
  unlockLevel: number
  /** Seconds a note takes to fall from the top of the lane to the line. */
  fallSeconds: number
  /** Note color for white keys and for black keys. */
  note: string
  noteAlt: string
}

export interface Buddy {
  id: BuddyId
  name: string
  kind: string
  instrument: string
  blurb: string
  world: WorldId
  unlockLevel: number
}

export const WORLDS: World[] = [
  { id: 'forest', name: 'Sakura Forest', japanese: 'さくらの森', unlockLevel: 1, fallSeconds: 2.6, note: '#f7819f', noteAlt: '#7fb069' },
  { id: 'ocean', name: 'Dragon Palace Sea', japanese: 'りゅうぐうの海', unlockLevel: 3, fallSeconds: 2.25, note: '#2fa8b8', noteAlt: '#ff8a70' },
  { id: 'candy', name: 'Wagashi Town', japanese: 'おかしの町', unlockLevel: 5, fallSeconds: 2, note: '#8dbb4b', noteAlt: '#f27aa5' },
  { id: 'volcano', name: 'Mount Fuji Festival', japanese: 'ふじ山まつり', unlockLevel: 7, fallSeconds: 1.75, note: '#e8492f', noteAlt: '#f5b52e' },
  { id: 'space', name: 'Moon Rabbit Sky', japanese: '月うさぎの空', unlockLevel: 9, fallSeconds: 1.5, note: '#f3c444', noteAlt: '#a78be8' },
]

export const BUDDIES: Buddy[] = [
  { id: 'kon', name: 'Kon', kind: 'fox', instrument: 'Shinobue flute', blurb: 'Whistles the tune along with you.', world: 'forest', unlockLevel: 2 },
  { id: 'tako', name: 'Tako', kind: 'octopus', instrument: 'Shamisen', blurb: 'Eight arms, three strings, always on the offbeat.', world: 'ocean', unlockLevel: 4 },
  { id: 'mochi', name: 'Mochi', kind: 'rice cake', instrument: 'Mokkin xylophone', blurb: 'Soft and squishy, but plays very quick notes.', world: 'candy', unlockLevel: 6 },
  { id: 'doron', name: 'Doron', kind: 'dragon', instrument: 'Taiko drum', blurb: 'Brings the big festival beat. Don, don, ka!', world: 'volcano', unlockLevel: 8 },
  { id: 'tsuki', name: 'Tsuki', kind: 'moon rabbit', instrument: 'Koto', blurb: 'Rolls sparkling chords down from the moon.', world: 'space', unlockLevel: 10 },
]

export const worldById = (id: WorldId) => WORLDS.find((world) => world.id === id)!
export const buddyById = (id: BuddyId) => BUDDIES.find((buddy) => buddy.id === id)!
