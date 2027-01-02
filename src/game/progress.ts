import { canUse, isShopId, SHOP, type Gear, type ShopId } from '@/data/shop'
import { BUDDIES, WORLDS, buddyById, buddyOf, popBuddyNeed, type Buddy, type BuddyId, type World } from '@/data/worlds'
import { starsFor, type Tally } from './judge'
import { ALL_SONGS, monsterOf, POP_SONGS, songsInWorld, type Song } from './songs'

export interface SongBest {
  stars: number
  points: number
}

export interface Progress {
  /** Empty until the player signs up with a name. */
  name: string
  points: number
  best: Record<string, SongBest>
  /** Chart notes that were Wrong last time, used by Training. */
  misses: Record<string, number[]>
  /** Buddies the player has sent home; everyone else unlocked is in the band. */
  resting: BuddyId[]
  muted: boolean
  /** Local calendar day, YYYY-MM-DD, for the Piano buddy uses. */
  buddyDay: string
  buddyUses: number
  /** Shop instruments the player has bought. */
  owned: ShopId[]
  /** Shop instrument each buddy is holding. Missing means the free starting instrument. */
  gear: Gear
  /** True after the player has watched the trip to Rhythm Quest. */
  universeSeen: boolean
}

export interface SongOutcome {
  songId: string
  tally: Tally
  stars: number
  newRecord: boolean
  pointsBefore: number
  pointsAfter: number
  /** A monster song that earned only 1 star, so its points were not kept. */
  monsterLost: boolean
  newBuddies: Buddy[]
  /** New buddies who waited in the inventory because the band already had 5. */
  waitingBuddies: Buddy[]
  newWorlds: World[]
}

const STORAGE_KEY = 'piano-quest:v1'
const FIRST_STEP = 2000
const STEP_GROWTH = 500
const NAME_LIMIT = 16
/** Stars needed to defeat a monster and welcome its world's buddy. */
export const MONSTER_STARS = 2
/** Only this many buddies can play in the band. The rest wait in the inventory. */
export const BAND_LIMIT = 5

export const emptyProgress = (): Progress => ({ name: '', points: 0, best: {}, misses: {}, resting: [], muted: false, buddyDay: '', buddyUses: 0, owned: [], gear: {}, universeSeen: false })

export function buyInstrument(progress: Progress, id: ShopId): Progress | null {
  const item = SHOP.find((shop) => shop.id === id)
  if (!item || progress.owned.includes(id) || progress.points < item.price) return null
  return { ...progress, points: progress.points - item.price, owned: [...progress.owned, id] }
}

/** Puts a bought shop instrument on a buddy, or returns them to the free starting instrument. */
export function equipInstrument(progress: Progress, buddyId: BuddyId, gear: ShopId | null): Progress {
  const buddy = buddyById(buddyId)
  if (gear && (!progress.owned.includes(gear) || !canUse(buddy, gear))) return progress
  const next = { ...progress.gear }
  if (gear) next[buddyId] = gear
  else delete next[buddyId]
  return { ...progress, gear: next }
}

export function cleanName(value: string) {
  return value.replace(/\s+/g, ' ').trim().slice(0, NAME_LIMIT)
}

/** Total points needed to reach a level. Each level takes 500 more than the last. */
export function pointsForLevel(level: number): number {
  const steps = level - 1
  return steps * FIRST_STEP + (STEP_GROWTH * steps * (steps - 1)) / 2
}

export function levelFor(points: number): number {
  let level = 1
  while (points >= pointsForLevel(level + 1)) level++
  return level
}

export function levelProgress(points: number) {
  const level = levelFor(points)
  const start = pointsForLevel(level)
  const end = pointsForLevel(level + 1)
  return { level, percent: ((points - start) / (end - start)) * 100, toNext: end - points }
}

const WORLD_SONGS = WORLDS.flatMap((world) => songsInWorld(world.id))

/** The world song that must earn 2 or 3 stars before this one opens. */
export function songBefore(song: Song) {
  if (song.world === 'pop') return undefined
  const index = WORLD_SONGS.findIndex((item) => item.id === song.id)
  return index > 0 ? WORLD_SONGS[index - 1] : undefined
}

/** A world song opens after 2 or 3 stars on the song before it. A song already played stays open. Pop songs stay open. */
export function isSongUnlocked(song: Song, best: Progress['best']) {
  if (song.world === 'pop' || best[song.id]) return true
  const previous = songBefore(song)
  return !previous || (best[previous.id]?.stars ?? 0) >= MONSTER_STARS
}

export const isWorldUnlocked = (world: World, best: Progress['best']) => {
  const first = songsInWorld(world.id)[0]
  return Boolean(first && isSongUnlocked(first, best))
}

/** Pop songs with 2 or 3 stars on medium or hard. Easy does not count, and each song counts once. */
export function popSongsCleared(best: Progress['best']) {
  return POP_SONGS.filter((song) =>
    (best[bestKey(song, 'medium')]?.stars ?? 0) >= MONSTER_STARS
    || (best[bestKey(song, 'hard')]?.stars ?? 0) >= MONSTER_STARS,
  ).length
}

/** Full Moon Finale with 2 or 3 stars opens the trip to Rhythm Quest. */
export function finaleCleared(best: Progress['best']) {
  return (best.fullmoon?.stars ?? 0) >= MONSTER_STARS
}

/** A buddy joins after 2 or 3 stars on that world's monster song. Pop buddies join one by one as more pop songs are cleared on medium or hard. */
export function buddyMet(buddy: Buddy, best: Progress['best']) {
  if (buddy.world === 'pop') return popSongsCleared(best) >= popBuddyNeed(buddy)
  const monster = monsterOf(buddy.world)
  return Boolean(monster && (best[monster.id]?.stars ?? 0) >= MONSTER_STARS)
}

export const unlockedBuddies = (progress: Progress) => BUDDIES.filter((buddy) => buddyMet(buddy, progress.best))
export const bandFor = (progress: Progress) =>
  unlockedBuddies(progress).filter((buddy) => !progress.resting.includes(buddy.id))

/** Keeps the band at 5. Extra buddies move to the inventory. */
export function fitBand(progress: Progress): Progress {
  const active = bandFor(progress)
  if (active.length <= BAND_LIMIT) return progress
  const keep = new Set(active.slice(0, BAND_LIMIT).map((buddy) => buddy.id))
  const resting = unlockedBuddies(progress).filter((buddy) => !keep.has(buddy.id)).map((buddy) => buddy.id)
  return { ...progress, resting }
}

/** A new buddy joins the band when there is room, and otherwise waits in the inventory. */
export function placeNewBuddies(progress: Progress, newcomers: readonly Buddy[]): Progress {
  if (!newcomers.length) return fitBand(progress)
  const newIds = new Set(newcomers.map((buddy) => buddy.id))
  const already = bandFor(progress).filter((buddy) => !newIds.has(buddy.id)).length
  const room = Math.max(0, BAND_LIMIT - already)
  const waiting = newcomers.slice(room).map((buddy) => buddy.id)
  const resting = progress.resting.filter((id) => !newIds.has(id))
  return fitBand({ ...progress, resting: [...resting, ...waiting] })
}

export function bestKey(song: Song, difficulty = 'medium') {
  return song.world === 'pop' ? `${song.id}:${difficulty}` : song.id
}

export function finishSong(progress: Progress, song: Song, tally: Tally, misses: number[] = [], difficulty = 'medium') {
  const stars = starsFor(tally)
  const key = bestKey(song, difficulty)
  const previous = progress.best[key]
  const monsterLost = Boolean(song.monster && stars < MONSTER_STARS)
  const gained = monsterLost ? 0 : tally.points
  const pointsAfter = progress.points + gained
  const buddy = song.monster && song.world !== 'pop' ? buddyOf(song.world) : undefined
  const joined = Boolean(buddy && stars >= MONSTER_STARS && !buddyMet(buddy, progress.best))
  const best = {
    ...progress.best,
    [key]: {
      stars: Math.max(stars, previous?.stars ?? 0),
      points: Math.max(monsterLost ? 0 : tally.points, previous?.points ?? 0),
    },
  }
  const secrets = BUDDIES.filter((item) => item.world === 'pop' && buddyMet(item, best) && !buddyMet(item, progress.best))
  const newcomers = [...(joined && buddy ? [buddy] : []), ...secrets]
  const next = placeNewBuddies({
    ...progress,
    points: pointsAfter,
    best,
    misses: { ...progress.misses, [key]: misses },
  }, newcomers)
  return {
    progress: next,
    outcome: {
      songId: song.id,
      tally,
      stars,
      newRecord: previous !== undefined && !monsterLost && tally.points > previous.points,
      pointsBefore: progress.points,
      pointsAfter,
      monsterLost,
      newBuddies: newcomers,
      waitingBuddies: newcomers.filter((item) => next.resting.includes(item.id)),
      newWorlds: (() => {
        if (!song.monster || song.world === 'pop' || stars < MONSTER_STARS) return []
        const next = WORLDS[WORLDS.findIndex((world) => world.id === song.world) + 1]
        return next && !isWorldUnlocked(next, progress.best) ? [next] : []
      })(),
    } satisfies SongOutcome,
  }
}

const isCount = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0

/** Reads saved progress, dropping anything malformed instead of failing to start. */
export function parseProgress(raw: string | null): Progress {
  const progress = emptyProgress()
  if (!raw) return progress
  try {
    const saved: unknown = JSON.parse(raw)
    if (typeof saved !== 'object' || saved === null) return progress
    const { name, points, best, misses, resting, muted, buddyDay, buddyUses, owned, gear, universeSeen } = saved as Record<string, unknown>
    if (typeof name === 'string') progress.name = cleanName(name)
    if (isCount(points)) progress.points = Math.floor(points)
    if (typeof best === 'object' && best !== null) {
      for (const [key, entry] of Object.entries(best as Record<string, Partial<SongBest> | undefined>)) {
        const known = ALL_SONGS.some((song) => key === song.id || key.startsWith(`${song.id}:`))
        if (known && entry && isCount(entry.stars) && isCount(entry.points)) {
          progress.best[key] = { stars: Math.min(3, entry.stars), points: entry.points }
        }
      }
    }
    if (typeof misses === 'object' && misses !== null) {
      for (const [key, list] of Object.entries(misses as Record<string, unknown>)) {
        if (Array.isArray(list)) progress.misses[key] = list.filter((item) => isCount(item)).map((item) => Math.floor(item))
      }
    }
    if (Array.isArray(resting)) progress.resting = BUDDIES.map((buddy) => buddy.id).filter((id) => resting.includes(id))
    Object.assign(progress, fitBand(progress))
    progress.muted = muted === true
    progress.universeSeen = universeSeen === true
    if (typeof buddyDay === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(buddyDay)) progress.buddyDay = buddyDay
    if (isCount(buddyUses)) progress.buddyUses = Math.min(3, Math.floor(buddyUses))
    if (Array.isArray(owned)) progress.owned = SHOP.map((item) => item.id).filter((id) => owned.includes(id))
    if (typeof gear === 'object' && gear !== null) {
      for (const buddy of BUDDIES) {
        const chosen = (gear as Record<string, unknown>)[buddy.id]
        if (typeof chosen === 'string' && isShopId(chosen) && progress.owned.includes(chosen) && canUse(buddy, chosen)) {
          progress.gear[buddy.id] = chosen
        }
      }
    }
  } catch {
    return progress
  }
  return progress
}

export function loadProgress(): Progress {
  try {
    return parseProgress(localStorage.getItem(STORAGE_KEY))
  } catch {
    return emptyProgress()
  }
}

/** Returns false when the browser refuses to store data, such as in some private windows. */
export function saveProgress(progress: Progress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}
