import { BUDDIES, type Buddy, type BuddyId, type BuddyPart } from './worlds'

export type ShopId = 'piano' | 'recorder' | 'violin' | 'harp' | 'guitar' | 'trumpet' | 'cello' | 'accordion'
export type PlayPart = BuddyPart | ShopId

export interface ShopInstrument {
  id: ShopId
  name: string
  price: number
  blurb: string
}

export const SHOP: ShopInstrument[] = [
  { id: 'piano', name: 'Piano', price: 45000, blurb: 'Bright keys that ring under the melody.' },
  { id: 'recorder', name: 'Recorder', price: 46000, blurb: 'A light wooden pipe with a clear tune.' },
  { id: 'violin', name: 'Violin', price: 46500, blurb: 'A singing string that follows every note.' },
  { id: 'harp', name: 'Harp', price: 47000, blurb: 'Soft plucked strings that roll through a chord.' },
  { id: 'guitar', name: 'Guitar', price: 48000, blurb: 'Warm strums on the offbeat.' },
  { id: 'trumpet', name: 'Trumpet', price: 48500, blurb: 'A bright brass call on the beat.' },
  { id: 'cello', name: 'Cello', price: 49000, blurb: 'A low, round voice under the song.' },
  { id: 'accordion', name: 'Accordion', price: 50000, blurb: 'A squeezebox that fills the chorus.' },
]

const SHOP_IDS = SHOP.map((item) => item.id)

/** Each buddy keeps a free starting instrument and can learn 2 shop instruments. */
export const buddyExtras = (buddy: Buddy): ShopId[] => {
  const index = BUDDIES.findIndex((item) => item.id === buddy.id)
  const extras = [SHOP_IDS[index % SHOP_IDS.length], SHOP_IDS[(index + 3) % SHOP_IDS.length]].filter((id) => id !== buddy.part)
  for (const id of SHOP_IDS) {
    if (extras.length === 2) break
    if (id !== buddy.part && !extras.includes(id)) extras.push(id)
  }
  return extras
}

export const shopById = (id: ShopId) => SHOP.find((item) => item.id === id)!

export const isShopId = (value: string): value is ShopId => SHOP_IDS.includes(value as ShopId)

export function instrumentName(buddy: Buddy, gear: ShopId | undefined) {
  return gear ? shopById(gear).name : buddy.instrument
}

export function canUse(buddy: Buddy, gear: ShopId) {
  return buddyExtras(buddy).includes(gear)
}

export type Gear = Partial<Record<BuddyId, ShopId>>
