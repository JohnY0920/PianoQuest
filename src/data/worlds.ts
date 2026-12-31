export type WorldId =
  | 'forest' | 'ocean' | 'candy' | 'volcano' | 'space'
  | 'bamboo' | 'lantern' | 'snow' | 'firework' | 'star'
  | 'notea' | 'notes' | 'noted' | 'notef' | 'notas' | 'notdf' | 'notad' | 'notesf' | 'fourkeys' | 'concert'
  | 'wall' | 'palace' | 'li' | 'tea' | 'moongate' | 'lanternst' | 'dragonboat' | 'silk' | 'temple' | 'moonfest'
  | 'pop'
export type BuddyId =
  | 'kon' | 'tako' | 'mochi' | 'doron' | 'tsuki' | 'suzu' | 'cho' | 'yuki' | 'hana' | 'hoshi'
  | 'alto' | 'rin' | 'boom' | 'pip' | 'duet' | 'chord' | 'clef' | 'metro' | 'scale' | 'maestro'
  | 'mei' | 'bao' | 'yu' | 'hua' | 'yan' | 'mao' | 'long' | 'tuo' | 'yang' | 'yue'
  | 'mimi' | 'usa' | 'kuma' | 'pen' | 'hitsuji' | 'kero' | 'risu' | 'tanu' | 'piyo' | 'hamu' | 'aza' | 'kame' | 'kujira' | 'fuku' | 'chiku'
export type BuddyPart = 'flute' | 'shamisen' | 'mokkin' | 'taiko' | 'koto' | 'suzu' | 'shakuhachi' | 'biwa' | 'kotori' | 'kane'

export interface World {
  id: Exclude<WorldId, 'pop'>
  name: string
  japanese: string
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
  /** Pop buddies each have their own card color. */
  color?: string
}

export const WORLDS: World[] = [
  { id: 'forest', name: 'Sakura Forest', japanese: 'さくらの森', fallSeconds: 2.1, color: '#f7819f' },
  { id: 'ocean', name: 'Dragon Palace Sea', japanese: 'りゅうぐうの海', fallSeconds: 1.95, color: '#2fa8b8' },
  { id: 'candy', name: 'Wagashi Town', japanese: 'おかしの町', fallSeconds: 1.8, color: '#8dbb4b' },
  { id: 'volcano', name: 'Mount Fuji Festival', japanese: 'ふじ山まつり', fallSeconds: 1.7, color: '#e8492f' },
  { id: 'space', name: 'Tea Garden', japanese: 'お茶のにわ', fallSeconds: 1.64, color: '#7dba6a' },
  { id: 'bamboo', name: 'Panda Hill', japanese: 'パンダのおか', fallSeconds: 1.58, color: '#6fbf73' },
  { id: 'lantern', name: 'Koi Pond', japanese: 'こいのいけ', fallSeconds: 1.52, color: '#3aa0c8' },
  { id: 'snow', name: 'Rice Field', japanese: 'たんぼ', fallSeconds: 1.46, color: '#d4b44a' },
  { id: 'firework', name: 'Onsen Village', japanese: 'おんせんのむら', fallSeconds: 1.4, color: '#7eb6d9' },
  { id: 'star', name: 'Star Festival', japanese: 'たなばたまつり', fallSeconds: 1.34, color: '#5b6fd6' },
  { id: 'notea', name: 'A Note Garden', japanese: 'A', fallSeconds: 1.32, color: '#f7819f' },
  { id: 'notes', name: 'S Bell Lane', japanese: 'S', fallSeconds: 1.3, color: '#3fb4c4' },
  { id: 'noted', name: 'D Drum Hall', japanese: 'D', fallSeconds: 1.28, color: '#f5b52e' },
  { id: 'notef', name: 'F Flute Hill', japanese: 'F', fallSeconds: 1.26, color: '#8dbb4b' },
  { id: 'notas', name: 'A and S Bridge', japanese: 'A S', fallSeconds: 1.24, color: '#e38ab0' },
  { id: 'notdf', name: 'D and F Stage', japanese: 'D F', fallSeconds: 1.22, color: '#d4b44a' },
  { id: 'notad', name: 'A and D Tower', japanese: 'A D', fallSeconds: 1.2, color: '#f0a06a' },
  { id: 'notesf', name: 'S and F Path', japanese: 'S F', fallSeconds: 1.18, color: '#6fbf9a' },
  { id: 'fourkeys', name: 'Four Keys Square', japanese: 'A S D F', fallSeconds: 1.16, color: '#c47ad4' },
  { id: 'concert', name: 'Grand Piano Concert', japanese: 'ピアノ', fallSeconds: 1.14, color: '#6d7fe0' },
  { id: 'wall', name: 'Great Wall', japanese: '', fallSeconds: 1.12, color: '#c4a46a' },
  { id: 'palace', name: 'Palace Courtyard', japanese: '', fallSeconds: 1.1, color: '#e23f3f' },
  { id: 'li', name: 'Li River', japanese: '', fallSeconds: 1.08, color: '#3aa0c8' },
  { id: 'tea', name: 'Tea Mountain', japanese: '', fallSeconds: 1.06, color: '#6fbf73' },
  { id: 'moongate', name: 'Moon Gate Garden', japanese: '', fallSeconds: 1.04, color: '#d4b44a' },
  { id: 'lanternst', name: 'Lantern Street', japanese: '', fallSeconds: 1.02, color: '#e8492f' },
  { id: 'dragonboat', name: 'Dragon Boat River', japanese: '', fallSeconds: 1, color: '#2fa8b8' },
  { id: 'silk', name: 'Silk Road', japanese: '', fallSeconds: 0.98, color: '#e0a05a' },
  { id: 'temple', name: 'Temple Bell Hill', japanese: '', fallSeconds: 0.96, color: '#8d7ab8' },
  { id: 'moonfest', name: 'Moon Festival', japanese: '', fallSeconds: 0.94, color: '#f0c84a' },
]

export const BUDDIES: Buddy[] = [
  { id: 'kon', name: 'Kon', kind: 'fox', instrument: 'Shinobue flute', blurb: 'Whistles the tune along with you.', world: 'forest', part: 'flute' },
  { id: 'tako', name: 'Tako', kind: 'octopus', instrument: 'Shamisen', blurb: 'Eight arms, three strings, always on the offbeat.', world: 'ocean', part: 'shamisen' },
  { id: 'mochi', name: 'Mochi', kind: 'rice cake', instrument: 'Mokkin xylophone', blurb: 'Soft and squishy, but plays very quick notes.', world: 'candy', part: 'mokkin' },
  { id: 'doron', name: 'Doron', kind: 'dragon', instrument: 'Taiko drum', blurb: 'Brings the big festival beat. Don, don, ka!', world: 'volcano', part: 'taiko' },
  { id: 'tsuki', name: 'Neko', kind: 'tea cat', instrument: 'Suzu bells', blurb: 'Rings little bells while the tea is poured.', world: 'space', part: 'suzu' },
  { id: 'suzu', name: 'Pan', kind: 'panda', instrument: 'Shakuhachi', blurb: 'Munches bamboo, then plays a low bamboo flute.', world: 'bamboo', part: 'shakuhachi' },
  { id: 'cho', name: 'Koi', kind: 'koi', instrument: 'Biwa', blurb: 'Plucks a bright biwa beside the pond.', world: 'lantern', part: 'biwa' },
  { id: 'yuki', name: 'Suzume', kind: 'sparrow', instrument: 'Kotori-bue', blurb: 'Chirps a tiny bird flute over the rice field.', world: 'snow', part: 'kotori' },
  { id: 'hana', name: 'Saru', kind: 'monkey', instrument: 'Kane', blurb: 'Strikes the shrine bell after a warm bath. Kan!', world: 'firework', part: 'kane' },
  { id: 'hoshi', name: 'Tsuru', kind: 'crane', instrument: 'Koto', blurb: 'Plucks a long koto under the festival stars.', world: 'star', part: 'koto' },
  { id: 'alto', name: 'Alto', kind: 'singing note', instrument: 'Shinobue flute', blurb: 'Sings the A notes and whistles along.', world: 'notea', part: 'flute', color: '#f7819f' },
  { id: 'rin', name: 'Rin', kind: 'bell', instrument: 'Suzu bells', blurb: 'Rings a bright S-key chime.', world: 'notes', part: 'suzu', color: '#3fb4c4' },
  { id: 'boom', name: 'Boom', kind: 'drum', instrument: 'Taiko drum', blurb: 'Keeps the D-key beat. Don, don!', world: 'noted', part: 'taiko', color: '#f5b52e' },
  { id: 'pip', name: 'Pip', kind: 'flute', instrument: 'Shakuhachi', blurb: 'Plays a clear F-key tune.', world: 'notef', part: 'shakuhachi', color: '#8dbb4b' },
  { id: 'duet', name: 'Duet', kind: 'note pair', instrument: 'Mokkin xylophone', blurb: 'Two notes that always play together.', world: 'notas', part: 'mokkin', color: '#e38ab0' },
  { id: 'chord', name: 'Chord', kind: 'chord', instrument: 'Koto', blurb: 'Stacks three notes into one happy sound.', world: 'notdf', part: 'koto', color: '#d4b44a' },
  { id: 'clef', name: 'Clef', kind: 'treble clef', instrument: 'Biwa', blurb: 'Marks the start of every staff.', world: 'notad', part: 'biwa', color: '#f0a06a' },
  { id: 'metro', name: 'Metro', kind: 'metronome', instrument: 'Kane', blurb: 'Ticks the beat so nobody rushes.', world: 'notesf', part: 'kane', color: '#6fbf9a' },
  { id: 'scale', name: 'Scale', kind: 'music scale', instrument: 'Kotori-bue', blurb: 'Climbs up and down the notes.', world: 'fourkeys', part: 'kotori', color: '#c47ad4' },
  { id: 'maestro', name: 'Maestro', kind: 'conductor', instrument: 'Shamisen', blurb: 'Waves the baton for the grand concert.', world: 'concert', part: 'shamisen', color: '#6d7fe0' },
  { id: 'mei', name: 'Mei', kind: 'red panda', instrument: 'Dizi flute', blurb: 'Whistles a bright dizi tune along the wall.', world: 'wall', part: 'flute', color: '#c4a46a' },
  { id: 'bao', name: 'Bao', kind: 'lion', instrument: 'Lion drum', blurb: 'Booms the lion-dance drum in the courtyard.', world: 'palace', part: 'taiko', color: '#e23f3f' },
  { id: 'yu', name: 'Yu', kind: 'cormorant', instrument: 'Erhu', blurb: 'Sings a slow erhu song over the river.', world: 'li', part: 'shamisen', color: '#3aa0c8' },
  { id: 'hua', name: 'Hua', kind: 'goat', instrument: 'Pipa', blurb: 'Plucks a pipa between the tea rows.', world: 'tea', part: 'biwa', color: '#6fbf73' },
  { id: 'yan', name: 'Yan', kind: 'swallow', instrument: 'Guzheng', blurb: 'Brushes a guzheng under the moon gate.', world: 'moongate', part: 'koto', color: '#d4b44a' },
  { id: 'mao', name: 'Mao', kind: 'cat', instrument: 'Suona', blurb: 'Toots a happy suona down lantern street.', world: 'lanternst', part: 'shakuhachi', color: '#e8492f' },
  { id: 'long', name: 'Long', kind: 'little dragon', instrument: 'Dragon drum', blurb: 'Keeps the dragon-boat beat. Dong, dong!', world: 'dragonboat', part: 'taiko', color: '#2fa8b8' },
  { id: 'tuo', name: 'Tuo', kind: 'camel', instrument: 'Horsehead fiddle', blurb: 'Plays a sandy fiddle song on the Silk Road.', world: 'silk', part: 'biwa', color: '#e0a05a' },
  { id: 'yang', name: 'Yang', kind: 'ram', instrument: 'Temple bell', blurb: 'Rings the temple bell on the hill. Dang!', world: 'temple', part: 'kane', color: '#8d7ab8' },
  { id: 'yue', name: 'Yue', kind: 'moon rabbit', instrument: 'Guqin', blurb: 'Plucks a quiet guqin under the festival moon.', world: 'moonfest', part: 'koto', color: '#f0c84a' },
  { id: 'mimi', name: 'Poko', kind: 'puppy', instrument: 'Mokkin xylophone', blurb: 'Wags along and taps the bright pop notes.', world: 'pop', part: 'mokkin', color: '#f7819f' },
  { id: 'usa', name: 'Usa', kind: 'rabbit', instrument: 'Suzu bells', blurb: 'Hops on the beat and rings tiny bells.', world: 'pop', part: 'suzu', color: '#f2a0c0' },
  { id: 'kuma', name: 'Kuma', kind: 'bear', instrument: 'Taiko drum', blurb: 'Gives the pop songs a warm, round drum.', world: 'pop', part: 'taiko', color: '#c9854a' },
  { id: 'pen', name: 'Pen', kind: 'penguin', instrument: 'Shamisen', blurb: 'Waddles in and plucks a bright shamisen.', world: 'pop', part: 'shamisen', color: '#5b6fd6' },
  { id: 'hitsuji', name: 'Hitsuji', kind: 'sheep', instrument: 'Shinobue flute', blurb: 'Whistles a fluffy tune over the chorus.', world: 'pop', part: 'flute', color: '#d8c4a0' },
  { id: 'kero', name: 'Kero', kind: 'frog', instrument: 'Biwa', blurb: 'Plucks the biwa beside a little puddle.', world: 'pop', part: 'biwa', color: '#6fbf73' },
  { id: 'risu', name: 'Risu', kind: 'squirrel', instrument: 'Kotori-bue', blurb: 'Chirps a tiny flute between the notes.', world: 'pop', part: 'kotori', color: '#e0a05a' },
  { id: 'tanu', name: 'Tanu', kind: 'tanuki', instrument: 'Kane', blurb: 'Strikes a bright bell on the chorus. Kan!', world: 'pop', part: 'kane', color: '#b8845a' },
  { id: 'piyo', name: 'Piyo', kind: 'chick', instrument: 'Koto', blurb: 'Plucks a small koto with busy little wings.', world: 'pop', part: 'koto', color: '#f0c84a' },
  { id: 'hamu', name: 'Hamu', kind: 'hamster', instrument: 'Mokkin xylophone', blurb: 'Stuffs the beat into both cheeks, then plays.', world: 'pop', part: 'mokkin', color: '#f0b27a' },
  { id: 'aza', name: 'Aza', kind: 'seal', instrument: 'Suzu bells', blurb: 'Claps along and rings bells by the shore.', world: 'pop', part: 'suzu', color: '#7eb6d9' },
  { id: 'kame', name: 'Kame', kind: 'turtle', instrument: 'Kane', blurb: 'Takes it slow, then rings the bell right on time.', world: 'pop', part: 'kane', color: '#6eae78' },
  { id: 'kujira', name: 'Kujira', kind: 'whale', instrument: 'Shakuhachi', blurb: 'Blows a low bamboo flute like a faraway song.', world: 'pop', part: 'shakuhachi', color: '#4f8fb8' },
  { id: 'fuku', name: 'Fuku', kind: 'owl', instrument: 'Koto', blurb: 'Plays a night koto when the pop stars come out.', world: 'pop', part: 'koto', color: '#8d7ab8' },
  { id: 'chiku', name: 'Chiku', kind: 'hedgehog', instrument: 'Mokkin xylophone', blurb: 'Taps a bright xylophone beat with tiny paws.', world: 'pop', part: 'mokkin', color: '#c47a6a' },
]

export const POP_BUDDIES = BUDDIES.filter((buddy) => buddy.world === 'pop')
/** Songs with 2 or 3 stars on medium or hard needed for each pop buddy, in order. */
export const popBuddyNeed = (buddy: Buddy) => 1 + POP_BUDDIES.findIndex((item) => item.id === buddy.id) * 2

export const buddyHome = (buddy: Buddy) => (buddy.world === 'pop' ? 'Pop songs' : worldById(buddy.world).name)
export const buddyColor = (buddy: Buddy) => buddy.color ?? worldById(buddy.world as World['id']).color

export const worldById = (id: World['id']) => WORLDS.find((world) => world.id === id)!
export const buddyById = (id: BuddyId) => BUDDIES.find((buddy) => buddy.id === id)!
export const buddyOf = (world: World['id']) => BUDDIES.find((buddy) => buddy.world === world)!
