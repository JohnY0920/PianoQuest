export type WorldId =
  | 'forest' | 'ocean' | 'candy' | 'volcano' | 'space'
  | 'bamboo' | 'lantern' | 'snow' | 'firework' | 'star'
  | 'pop'
export type BuddyId = 'kon' | 'tako' | 'mochi' | 'doron' | 'tsuki' | 'suzu' | 'cho' | 'yuki' | 'hana' | 'hoshi' | 'mimi'
export type BuddyPart = 'flute' | 'shamisen' | 'mokkin' | 'taiko' | 'koto' | 'suzu' | 'shakuhachi' | 'biwa' | 'tsuzumi' | 'kane' | 'hyoshigi'

export interface World {
  id: Exclude<WorldId, 'pop'>
  name: string
  japanese: string
  unlockLevel: number
  /** Seconds a note takes to fall from the top of the lane to the line. */
  fallSeconds: number
  color: string
}

export interface Buddy {
  id: BuddyId
  name: string
  kind: string
  instrument: string
  blurb: string
  world: WorldId
  part: BuddyPart
}

export const WORLDS: World[] = [
  { id: 'forest', name: 'Sakura Forest', japanese: 'さくらの森', unlockLevel: 1, fallSeconds: 2.1, color: '#f7819f' },
  { id: 'ocean', name: 'Dragon Palace Sea', japanese: 'りゅうぐうの海', unlockLevel: 2, fallSeconds: 1.95, color: '#2fa8b8' },
  { id: 'candy', name: 'Wagashi Town', japanese: 'おかしの町', unlockLevel: 3, fallSeconds: 1.8, color: '#8dbb4b' },
  { id: 'volcano', name: 'Mount Fuji Festival', japanese: 'ふじ山まつり', unlockLevel: 4, fallSeconds: 1.7, color: '#e8492f' },
  { id: 'space', name: 'Tea Garden', japanese: 'お茶のにわ', unlockLevel: 5, fallSeconds: 1.64, color: '#7dba6a' },
  { id: 'bamboo', name: 'Panda Hill', japanese: 'パンダのおか', unlockLevel: 6, fallSeconds: 1.58, color: '#6fbf73' },
  { id: 'lantern', name: 'Koi Pond', japanese: 'こいのいけ', unlockLevel: 7, fallSeconds: 1.52, color: '#3aa0c8' },
  { id: 'snow', name: 'Maple Mountain', japanese: 'もみじのやま', unlockLevel: 8, fallSeconds: 1.46, color: '#e07a3d' },
  { id: 'firework', name: 'Onsen Village', japanese: 'おんせんのむら', unlockLevel: 9, fallSeconds: 1.4, color: '#7eb6d9' },
  { id: 'star', name: 'Bell Shrine', japanese: 'かねのほこら', unlockLevel: 10, fallSeconds: 1.34, color: '#d4a017' },
]

export const BUDDIES: Buddy[] = [
  { id: 'kon', name: 'Kon', kind: 'fox', instrument: 'Shinobue flute', blurb: 'Whistles the tune along with you.', world: 'forest', part: 'flute' },
  { id: 'tako', name: 'Tako', kind: 'octopus', instrument: 'Shamisen', blurb: 'Eight arms, three strings, always on the offbeat.', world: 'ocean', part: 'shamisen' },
  { id: 'mochi', name: 'Mochi', kind: 'rice cake', instrument: 'Mokkin xylophone', blurb: 'Soft and squishy, but plays very quick notes.', world: 'candy', part: 'mokkin' },
  { id: 'doron', name: 'Doron', kind: 'dragon', instrument: 'Taiko drum', blurb: 'Brings the big festival beat. Don, don, ka!', world: 'volcano', part: 'taiko' },
  { id: 'tsuki', name: 'Neko', kind: 'tea cat', instrument: 'Suzu bells', blurb: 'Rings little bells while the tea is poured.', world: 'space', part: 'suzu' },
  { id: 'suzu', name: 'Pan', kind: 'panda', instrument: 'Shakuhachi', blurb: 'Munches bamboo, then plays a low bamboo flute.', world: 'bamboo', part: 'shakuhachi' },
  { id: 'cho', name: 'Koi', kind: 'koi', instrument: 'Biwa', blurb: 'Plucks a bright biwa beside the pond.', world: 'lantern', part: 'biwa' },
  { id: 'yuki', name: 'Shika', kind: 'deer', instrument: 'Tsuzumi', blurb: 'Taps a small shoulder drum under the maple leaves.', world: 'snow', part: 'tsuzumi' },
  { id: 'hana', name: 'Saru', kind: 'monkey', instrument: 'Kane', blurb: 'Strikes the shrine bell after a warm bath. Kan!', world: 'firework', part: 'kane' },
  { id: 'hoshi', name: 'Hato', kind: 'dove', instrument: 'Hyoshigi', blurb: 'Clacks wooden clappers at the shrine gate.', world: 'star', part: 'hyoshigi' },
  { id: 'mimi', name: 'Poko', kind: 'puppy', instrument: 'Mokkin xylophone', blurb: 'Wags along and taps the bright pop notes.', world: 'pop', part: 'mokkin' },
]

export const buddyHome = (buddy: Buddy) => (buddy.world === 'pop' ? 'Pop songs' : worldById(buddy.world).name)
export const buddyColor = (buddy: Buddy) => (buddy.world === 'pop' ? '#f7819f' : worldById(buddy.world).color)

export const worldById = (id: World['id']) => WORLDS.find((world) => world.id === id)!
export const buddyById = (id: BuddyId) => BUDDIES.find((buddy) => buddy.id === id)!
export const buddyOf = (world: World['id']) => BUDDIES.find((buddy) => buddy.world === world)!
