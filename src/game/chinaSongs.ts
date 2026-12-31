import type { SongSource } from './songs'

const song = (
  id: string,
  title: string,
  meaning: string,
  credit: string,
  world: SongSource['world'],
  bpm: number,
  melody: string,
  harmony: string,
  monster = false,
): SongSource => ({ id, title, japanese: '', meaning, credit, world, bpm, melody, harmony, ...(monster ? { monster: true } : {}) })

const C = 'C:4 | G:4 | Am:4 | F:4 | C:4 | G:4 | F:4 | C:4'
const G = 'G:4 | D:4 | Em:4 | C:4 | G:4 | D:4 | C:4 | G:4'
const D = 'D:4 | A:4 | Bm:4 | G:4 | D:4 | A:4 | G:4 | D:4'
const F = 'F:4 | C:4 | Dm:4 | A#:4 | F:4 | C:4 | A#:4 | F:4'
const A = 'A:4 | E:4 | F#m:4 | D:4 | A:4 | E:4 | D:4 | A:4'

/** Simplified traditional Chinese melodies for Planet 3. */
export const CHINA_SOURCES: SongSource[] = [
  song('jasmine', 'Jasmine Flower', 'A sweet Jiangsu folk song', 'Traditional', 'wall', 96,
    'E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 C4:1 D4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2 | E4:1 D4:1 E4:1 G4:1 | A4:1 G4:1 E4:1 D4:1 | C4:1 D4:1 E4:1 G4:1 | E4:2 C4:2', C),
  song('bamboo', 'Purple Bamboo', 'A light bamboo-flute tune', 'Traditional', 'wall', 100,
    'A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 E4:1 G4:1 | A4:1 C5:1 D5:1 E5:1 | D5:2 C5:2 | A4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2', C),
  song('fengyang', 'Fengyang Flower Drum', 'A flower-drum song from Fengyang', 'Traditional', 'wall', 108,
    'G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:2 A4:2 | G4:1 E4:1 G4:1 A4:1 | C5:1 A4:1 G4:1 E4:1 | D4:1 E4:1 G4:1 A4:1 | G4:2 D4:2', G, true),

  song('plum', 'Plum Blossom Melody', 'An old plum-blossom tune', 'Traditional', 'palace', 92,
    'D4:1 F4:1 G4:1 A4:1 | G4:1 F4:1 D4:1 F4:1 | G4:1 A4:1 C5:1 A4:1 | G4:2 D4:2 | F4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 F4:1 D4:1 | C4:1 D4:1 F4:1 G4:1 | F4:2 D4:2', F),
  song('yangguan', 'Yangguan Pass', 'A farewell song from the old pass', 'Traditional', 'palace', 88,
    'A4:1 G4:1 E4:1 G4:1 | A4:1 C5:1 A4:1 G4:1 | E4:1 D4:1 E4:1 G4:1 | A4:2 E4:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 A3:2', A),
  song('birds', 'Hundred Birds', 'Birds singing toward the phoenix', 'Traditional', 'palace', 112,
    'E5:1 D5:1 C5:1 A4:1 | C5:1 D5:1 E5:1 G5:1 | E5:1 D5:1 C5:1 A4:1 | G4:2 E4:2 | A4:1 C5:1 D5:1 E5:1 | G5:1 E5:1 D5:1 C5:1 | A4:1 C5:1 D5:1 C5:1 | A4:2 E4:2', C, true),

  song('fisher', 'Fisherman Song', 'An evening song on the water', 'Traditional', 'li', 90,
    'D4:1 E4:1 G4:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 A4:1 C5:1 A4:1 | G4:2 D4:2 | E4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | C4:1 D4:1 E4:1 G4:1 | E4:2 D4:2', D),
  song('stream', 'High Mountain Flowing Water', 'Water running down the mountain', 'Traditional', 'li', 94,
    'G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | C5:1 D5:1 E5:1 D5:1 | C5:2 G4:2 | A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2', G),
  song('limoon', 'Li River Moon', 'Moonlight on the Li River peaks', 'Traditional', 'li', 98,
    'E4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | E4:1 G4:1 A4:1 C5:1 | D5:2 A4:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 A3:2', A, true),

  song('picktea', 'Tea Picking Song', 'Picking tea on the mountain', 'Traditional', 'tea', 102,
    'G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:2 G4:2 | A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 E4:1 G4:1 | D4:1 E4:1 G4:1 A4:1 | G4:2 D4:2', G),
  song('hillsong', 'Mountain Song', 'A calling song across the tea hills', 'Traditional', 'tea', 96,
    'C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 G4:2 | A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2', C),
  song('springtea', 'Spring Tea', 'The first tea leaves of spring', 'Traditional', 'tea', 104,
    'E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 C4:1 D4:1 | E4:1 G4:1 C5:1 A4:1 | G4:2 E4:2 | A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | C4:1 D4:1 E4:1 G4:1 | E4:2 C4:2', C, true),

  song('autumn', 'Autumn Moon', 'The autumn moon over the palace', 'Traditional', 'moongate', 86,
    'A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 E4:1 G4:1 | A4:1 C5:1 E5:1 D5:1 | C5:2 A4:2 | G4:1 A4:1 C5:1 D5:1 | E5:1 D5:1 C5:1 A4:1 | G4:1 A4:1 C5:1 A4:1 | G4:2 E4:2', A),
  song('ladder', 'Cloud Ladder', 'Climbing the steps under the moon', 'Traditional', 'moongate', 100,
    'D4:1 E4:1 G4:1 A4:1 | C5:1 A4:1 G4:1 E4:1 | D4:1 E4:1 G4:1 A4:1 | C5:2 A4:2 | D5:1 C5:1 A4:1 G4:1 | A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | E4:2 D4:2', D),
  song('gate', 'Moon Gate', 'Walking through the round garden gate', 'Traditional', 'moongate', 94,
    'G4:1 A4:1 C5:1 D5:1 | E5:1 D5:1 C5:1 A4:1 | G4:1 A4:1 C5:1 D5:1 | C5:2 G4:2 | A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2', G, true),

  song('lanternsong', 'Lantern Song', 'Lanterns glowing along the street', 'Traditional', 'lanternst', 106,
    'C5:1 A4:1 G4:1 A4:1 | C5:1 D5:1 C5:1 A4:1 | G4:1 A4:1 C5:1 D5:1 | C5:2 A4:2 | E4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 G4:2', C),
  song('riddle', 'Lantern Riddle', 'Guessing riddles under the lanterns', 'Traditional', 'lanternst', 110,
    'E4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 E4:2 | C5:1 D5:1 E5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | C5:1 A4:1 G4:1 E4:1 | G4:2 E4:2', C),
  song('nightfair', 'Night Fair', 'The lantern fair after dark', 'Traditional', 'lanternst', 114,
    'G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | E5:2 C5:2 | D5:1 C5:1 A4:1 G4:1 | A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | A4:2 G4:2', G, true),

  song('dragonbeat', 'Dragon Boat Beat', 'Drums racing with the dragon boat', 'Traditional', 'dragonboat', 116,
    'D4:1 D4:1 A4:1 G4:1 | E4:1 D4:1 E4:1 G4:1 | A4:1 G4:1 E4:1 D4:1 | A4:2 D4:2 | G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 A4:1 G4:1 E4:1 | D4:2 A3:2', D),
  song('riverdrum', 'River Drum', 'A drum song on the river', 'Traditional', 'dragonboat', 112,
    'A4:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | A4:2 E4:2 | C5:1 D5:1 C5:1 A4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 A3:2', A),
  song('boatrace', 'Boat Race', 'The dragon boats racing home', 'Traditional', 'dragonboat', 120,
    'E4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | D5:2 A4:2 | C5:1 D5:1 E5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 A3:2', A, true),

  song('silkroad', 'Silk Road Song', 'A traveler song across the sand', 'Traditional', 'silk', 92,
    'D4:1 F4:1 G4:1 A4:1 | G4:1 F4:1 D4:1 C4:1 | D4:1 F4:1 A4:1 G4:1 | F4:2 D4:2 | A4:1 G4:1 F4:1 D4:1 | F4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 F4:1 D4:1 | C4:2 D4:2', F),
  song('camelbell', 'Camel Bell', 'Bells ringing on the camel path', 'Traditional', 'silk', 98,
    'G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 C5:1 D5:1 C5:1 | A4:2 G4:2 | C5:1 D5:1 E5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | C5:1 A4:1 G4:1 E4:1 | G4:2 D4:2', G),
  song('desert', 'Desert Moon', 'The moon over the Silk Road', 'Traditional', 'silk', 90,
    'A4:1 G4:1 E4:1 D4:1 | E4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | E4:2 A3:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 A3:2', A, true),

  song('bellhill', 'Temple Bell', 'A bell ringing on the temple hill', 'Traditional', 'temple', 84,
    'D4:1 E4:1 G4:1 A4:1 | G4:1 E4:1 D4:1 C4:1 | D4:1 G4:1 A4:1 C5:1 | A4:2 G4:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | D4:2 G3:2', 'C:4 | G:4 | Am:4 | G:4 | C:4 | F:4 | G:4 | C:4'),
  song('incense', 'Incense Path', 'Walking the quiet path to the temple', 'Traditional', 'temple', 88,
    'E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 C4:1 D4:1 | E4:1 G4:1 A4:1 C5:1 | A4:2 E4:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | D4:2 C4:2', C),
  song('hilltop', 'Hilltop Bell', 'The last bell of the evening', 'Traditional', 'temple', 92,
    'G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:2 G4:2 | E5:1 D5:1 C5:1 A4:1 | C5:1 D5:1 E5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | G4:2 D4:2', G, true),

  song('mooncake', 'Mooncake Song', 'Sharing mooncakes under the moon', 'Traditional', 'moonfest', 101,
    'E4:1 G4:1 A4:1 C5:1 | A4:1 G4:1 E4:1 D4:1 | E4:1 G4:1 A4:1 C5:1 | D5:2 A4:2 | C5:1 A4:1 G4:1 E4:1 | G4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 E4:1 | G4:2 E4:2', C),
  song('rabbit', 'Moon Rabbit', 'The rabbit who lives on the moon', 'Traditional', 'moonfest', 104,
    'A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | A4:1 C5:1 D5:1 C5:1 | A4:2 E4:2 | G4:1 A4:1 C5:1 D5:1 | E5:1 D5:1 C5:1 A4:1 | G4:1 A4:1 C5:1 A4:1 | G4:2 E4:2', A),
  song('fullmoon', 'Full Moon Finale', 'The full moon over the festival', 'Traditional', 'moonfest', 108,
    'C5:1 D5:1 E5:1 D5:1 | C5:1 A4:1 G4:1 A4:1 | C5:1 D5:1 E5:1 G5:1 | E5:2 C5:2 | D5:1 C5:1 A4:1 G4:1 | A4:1 C5:1 D5:1 E5:1 | D5:1 C5:1 A4:1 G4:1 | A4:2 E4:2', A, true),
]
