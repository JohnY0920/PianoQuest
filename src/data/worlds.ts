export type WorldId =
  | 'forest' | 'ocean' | 'candy' | 'volcano' | 'space'
  | 'bamboo' | 'lantern' | 'snow' | 'firework' | 'star'
  | 'pop'
export type BuddyId = 'kon' | 'tako' | 'mochi' | 'doron' | 'tsuki' | 'suzu' | 'cho' | 'yuki' | 'hana' | 'hoshi' | 'mimi'
export type BuddyPart = 'flute' | 'shamisen' | 'mokkin' | 'taiko' | 'koto'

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
  { id: 'space', name: 'Moon Rabbit Sky', japanese: '月うさぎの空', unlockLevel: 5, fallSeconds: 1.64, color: '#f3c444' },
  { id: 'bamboo', name: 'Bamboo Grove', japanese: 'たけの林', unlockLevel: 6, fallSeconds: 1.58, color: '#6fbf73' },
  { id: 'lantern', name: 'Lantern Night', japanese: 'ちょうちんの夜', unlockLevel: 7, fallSeconds: 1.52, color: '#ff8a4c' },
  { id: 'snow', name: 'Snow Village', japanese: 'ゆきの村', unlockLevel: 8, fallSeconds: 1.46, color: '#8eb7e8' },
  { id: 'firework', name: 'Firework Bay', japanese: 'はなびの湾', unlockLevel: 9, fallSeconds: 1.4, color: '#c084fc' },
  { id: 'star', name: 'Star Festival', japanese: 'たなばた', unlockLevel: 10, fallSeconds: 1.34, color: '#f0c14a' },
]

export const BUDDIES: Buddy[] = [
  { id: 'kon', name: 'Kon', kind: 'fox', instrument: 'Shinobue flute', blurb: 'Whistles the tune along with you.', world: 'forest', part: 'flute' },
  { id: 'tako', name: 'Tako', kind: 'octopus', instrument: 'Shamisen', blurb: 'Eight arms, three strings, always on the offbeat.', world: 'ocean', part: 'shamisen' },
  { id: 'mochi', name: 'Mochi', kind: 'rice cake', instrument: 'Mokkin xylophone', blurb: 'Soft and squishy, but plays very quick notes.', world: 'candy', part: 'mokkin' },
  { id: 'doron', name: 'Doron', kind: 'dragon', instrument: 'Taiko drum', blurb: 'Brings the big festival beat. Don, don, ka!', world: 'volcano', part: 'taiko' },
  { id: 'tsuki', name: 'Kumo', kind: 'cloud puff', instrument: 'Koto', blurb: 'Floats a soft chord down from the night clouds.', world: 'space', part: 'koto' },
  { id: 'suzu', name: 'Pan', kind: 'panda', instrument: 'Shinobue flute', blurb: 'Munches bamboo, then plays a sleepy flute song.', world: 'bamboo', part: 'flute' },
  { id: 'cho', name: 'Hotaru', kind: 'firefly', instrument: 'Shamisen', blurb: 'Blinks along on the offbeat under the lanterns.', world: 'lantern', part: 'shamisen' },
  { id: 'yuki', name: 'Penpen', kind: 'penguin', instrument: 'Mokkin xylophone', blurb: 'Waddles in and taps bright notes like falling snow.', world: 'snow', part: 'mokkin' },
  { id: 'hana', name: 'Kingyo', kind: 'goldfish', instrument: 'Taiko drum', blurb: 'Splashes in time with the fireworks. Don, don, ka!', world: 'firework', part: 'taiko' },
  { id: 'hoshi', name: 'Tsuru', kind: 'crane', instrument: 'Koto', blurb: 'Folds wishes into the summer sky.', world: 'star', part: 'koto' },
  { id: 'mimi', name: 'Poko', kind: 'puppy', instrument: 'Mokkin xylophone', blurb: 'Wags along and taps the bright pop notes.', world: 'pop', part: 'mokkin' },
]

export const buddyHome = (buddy: Buddy) => (buddy.world === 'pop' ? 'Pop songs' : worldById(buddy.world).name)
export const buddyColor = (buddy: Buddy) => (buddy.world === 'pop' ? '#f7819f' : worldById(buddy.world).color)

export const worldById = (id: World['id']) => WORLDS.find((world) => world.id === id)!
export const buddyById = (id: BuddyId) => BUDDIES.find((buddy) => buddy.id === id)!
export const buddyOf = (world: World['id']) => BUDDIES.find((buddy) => buddy.world === world)!
