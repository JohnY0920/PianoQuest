import { BUDDIES, WORLDS, type Buddy, type BuddyId, type World } from '@/data/worlds'
import { starsFor, type Tally } from './judge'
import { SONGS } from './songs'

export interface SongBest {
  stars: number
  points: number
}

export interface Progress {
  points: number
  best: Record<string, SongBest>
  /** Buddies the player has sent home; everyone else unlocked is in the band. */
  resting: BuddyId[]
  muted: boolean
}

export interface SongOutcome {
  songId: string
  tally: Tally
  stars: number
  newRecord: boolean
  pointsBefore: number
  pointsAfter: number
  newBuddies: Buddy[]
  newWorlds: World[]
}

const STORAGE_KEY = 'piano-quest:v1'
const FIRST_STEP = 2000
const STEP_GROWTH = 500

export const emptyProgress = (): Progress => ({ points: 0, best: {}, resting: [], muted: false })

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

export const unlockedBuddies = (points: number) => BUDDIES.filter((buddy) => levelFor(points) >= buddy.unlockLevel)
export const isWorldUnlocked = (world: World, points: number) => levelFor(points) >= world.unlockLevel
export const bandFor = (progress: Progress) =>
  unlockedBuddies(progress.points).filter((buddy) => !progress.resting.includes(buddy.id))

export function finishSong(progress: Progress, songId: string, tally: Tally): { progress: Progress; outcome: SongOutcome } {
  const stars = starsFor(tally)
  const previous = progress.best[songId]
  const pointsAfter = progress.points + tally.points
  const before = levelFor(progress.points)
  const after = levelFor(pointsAfter)
  const isNew = ({ unlockLevel }: { unlockLevel: number }) => unlockLevel > before && unlockLevel <= after
  return {
    progress: {
      ...progress,
      points: pointsAfter,
      best: {
        ...progress.best,
        [songId]: {
          stars: Math.max(stars, previous?.stars ?? 0),
          points: Math.max(tally.points, previous?.points ?? 0),
        },
      },
    },
    outcome: {
      songId,
      tally,
      stars,
      newRecord: previous !== undefined && tally.points > previous.points,
      pointsBefore: progress.points,
      pointsAfter,
      newBuddies: BUDDIES.filter(isNew),
      newWorlds: WORLDS.filter(isNew),
    },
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
    const { points, best, resting, muted } = saved as Record<string, unknown>
    if (isCount(points)) progress.points = Math.floor(points)
    if (typeof best === 'object' && best !== null) {
      for (const song of SONGS) {
        const entry = (best as Record<string, Partial<SongBest> | undefined>)[song.id]
        if (entry && isCount(entry.stars) && isCount(entry.points)) {
          progress.best[song.id] = { stars: Math.min(3, entry.stars), points: entry.points }
        }
      }
    }
    if (Array.isArray(resting)) progress.resting = BUDDIES.map((buddy) => buddy.id).filter((id) => resting.includes(id))
    progress.muted = muted === true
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
