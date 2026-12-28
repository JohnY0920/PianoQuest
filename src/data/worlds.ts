export type WorldId = 'forest' | 'ocean' | 'candy' | 'volcano' | 'space'
export type BuddyId = 'kon' | 'tako' | 'mochi' | 'doron' | 'tsuki'

export interface World {
  id: WorldId
  name: string
  japanese: string
  unlockLevel: number
  /** Seconds a note takes to fall from the top of the lane to the line. */
  fallSeconds: number
  /** How many piano keys its songs use. The right hand joins after the first four. */
  keys: 4 | 6 | 8
  color: string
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
  { id: 'forest', name: 'Sakura Forest', japanese: 'さくらの森', unlockLevel: 1, fallSeconds: 2.1, keys: 4, color: '#f7819f' },
  { id: 'ocean', name: 'Dragon Palace Sea', japanese: 'りゅうぐうの海', unlockLevel: 3, fallSeconds: 1.85, keys: 4, color: '#2fa8b8' },
  { id: 'candy', name: 'Wagashi Town', japanese: 'おかしの町', unlockLevel: 5, fallSeconds: 1.6, keys: 6, color: '#8dbb4b' },
  { id: 'volcano', name: 'Mount Fuji Festival', japanese: 'ふじ山まつり', unlockLevel: 7, fallSeconds: 1.4, keys: 8, color: '#e8492f' },
  { id: 'space', name: 'Moon Rabbit Sky', japanese: '月うさぎの空', unlockLevel: 9, fallSeconds: 1.2, keys: 8, color: '#f3c444' },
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
