import { worldById } from '@/data/worlds'
import { bestKey, isWorldUnlocked, type Progress } from './progress'
import { POP_SONGS, SONGS, type Song } from './songs'

export const BUDDY_USES = 3

/** The player's local calendar day, so the 3 uses reset at their midnight. */
export function localDay(now = new Date()) {
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function usesLeft(progress: Progress, now = new Date()) {
  return progress.buddyDay === localDay(now) ? Math.max(0, BUDDY_USES - progress.buddyUses) : BUDDY_USES
}

/** Spends one of today's uses. After 3, the progress stays as it is. */
export function spendPianoBuddy(progress: Progress, now = new Date()) {
  const day = localDay(now)
  const used = progress.buddyDay === day ? progress.buddyUses : 0
  if (used >= BUDDY_USES) return { progress, allowed: false }
  return { progress: { ...progress, buddyDay: day, buddyUses: used + 1 }, allowed: true }
}

const starsOf = (progress: Progress, song: Song) =>
  song.world === 'pop' ? (progress.best[bestKey(song, 'medium')]?.stars ?? 0) : (progress.best[song.id]?.stars ?? 0)

const missesOf = (progress: Progress, song: Song) =>
  progress.misses[song.world === 'pop' ? bestKey(song, 'medium') : song.id]?.length
    ?? progress.misses[song.id]?.length
    ?? 0

function unlockedSongs(progress: Progress) {
  return [
    ...SONGS.filter((song) => song.world !== 'pop' && isWorldUnlocked(worldById(song.world), progress.points)),
    ...POP_SONGS,
  ]
}

export interface BuddyAdvice {
  next: Song
  nextWhy: string
  practice: Song
  practiceWhy: string
}

/** Next song to play, and the song to practise from missed notes. */
export function pianoAdvice(progress: Progress): BuddyAdvice {
  const songs = unlockedSongs(progress)
  const next = songs.find((song) => starsOf(progress, song) < 3) ?? songs[0]
  const stars = starsOf(progress, next)
  const nextWhy = stars === 0
    ? `${next.title} is the next song without 3 stars. Play it and see how it goes.`
    : `${next.title} has ${stars} ${stars === 1 ? 'star' : 'stars'}. Play it again and aim for 3.`

  const practiced = [...songs].sort((a, b) => missesOf(progress, b) - missesOf(progress, a))[0]
  const missed = missesOf(progress, practiced)
  const practice = missed > 0 ? practiced : next
  const practiceWhy = missed > 0
    ? `Practise ${practice.title}. You missed ${missed} ${missed === 1 ? 'note' : 'notes'} there last time. Open Training and play the hard parts until they are clean.`
    : `Practise ${practice.title}. It does not have 3 stars yet, so the fast parts are worth another try in Training.`

  return { next, nextWhy, practice, practiceWhy }
}

/** A cute reply to what the player typed. The greeting itself does not spend a use. */
export function buddyReply(progress: Progress, text: string) {
  const advice = pianoAdvice(progress)
  const said = text.trim().toLowerCase()
  const wantsPractice = /practi[cs]e|train|miss|wrong|hard/.test(said)
  const wantsNext = /next|play|song|what|do|help/.test(said)
  if (wantsPractice && !wantsNext) return `Okay, little star. ${advice.practiceWhy}`
  if (wantsNext && !wantsPractice) return `Yay! ${advice.nextWhy}`
  if (/^(hi|hello|hey|yo)\b/.test(said)) return `Hi hi! ${advice.nextWhy} ${advice.practiceWhy}`
  return `I heard you. ${advice.nextWhy} ${advice.practiceWhy}`
}
