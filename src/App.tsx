import { useEffect, useState } from 'react'
import { WORLDS, worldById, type WorldId } from '@/data/worlds'
import { audio } from '@/game/audio'
import { LANES } from '@/game/chart'
import type { Tally } from '@/game/judge'
import { bandFor, finishSong, isWorldUnlocked, loadProgress, saveProgress, type Progress, type SongOutcome } from '@/game/progress'
import { SONGS, type Song } from '@/game/songs'
import { Buddies } from '@/screens/Buddies'
import { Play } from '@/screens/Play'
import { Results } from '@/screens/Results'
import { Title } from '@/screens/Title'
import { WorldMap } from '@/screens/WorldMap'

type Screen =
  | { name: 'title' | 'map' }
  | { name: 'buddies'; from: 'title' | 'map' }
  | { name: 'play'; song: Song; attempt: number }
  | { name: 'results'; song: Song; outcome: SongOutcome }

const list = (keys: string[], type: 'conjunction' | 'disjunction') => new Intl.ListFormat('en-GB', { type }).format(keys)

/** Explains the controls before a player's first song, and again whenever a song brings new keys. */
function hintFor(song: Song, { best }: Progress) {
  const names = LANES.slice(0, worldById(song.world).keys).map((lane) => lane.key)
  const known = Math.max(0, ...SONGS.filter(({ id }) => best[id]).map(({ world }) => worldById(world).keys))
  if (known === 0) return `Press ${list(names, 'disjunction')} when a note fills its ring. Hold the long ones!`
  return names.length > known ? `New keys! Your right hand plays ${list(names.slice(4), 'conjunction')}.` : null
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [screen, setScreen] = useState<Screen>({ name: 'title' })
  const [saveFailed, setSaveFailed] = useState(false)
  const [world, setWorld] = useState<WorldId>(
    () => WORLDS.findLast((candidate) => isWorldUnlocked(candidate, progress.points))!.id,
  )

  const update = (next: Progress) => {
    setProgress(next)
    setSaveFailed(!saveProgress(next))
  }

  useEffect(() => {
    audio.setMuted(progress.muted)
  }, [progress.muted])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [screen.name])

  const setMuted = (muted: boolean) => update({ ...progress, muted })
  const openMap = () => setScreen({ name: 'map' })
  const play = (song: Song) => {
    // Browsers only allow sound to begin inside a click, so wake it here rather than in the next screen.
    audio.start()
    setWorld(song.world)
    setScreen((current) => ({ name: 'play', song, attempt: current.name === 'play' ? current.attempt + 1 : 0 }))
  }
  const finish = (song: Song, tally: Tally) => {
    const result = finishSong(progress, song.id, tally)
    update(result.progress)
    const newest = result.outcome.newWorlds.at(-1)
    if (newest) setWorld(newest.id)
    setScreen({ name: 'results', song, outcome: result.outcome })
  }

  switch (screen.name) {
    case 'title':
      return <Title progress={progress} onStart={openMap} onBuddies={() => setScreen({ name: 'buddies', from: 'title' })} onMute={setMuted} />
    case 'map':
      return (
        <WorldMap
          progress={progress} world={world} saveFailed={saveFailed} onWorld={setWorld} onPlay={play} onMute={setMuted}
          onBuddies={() => setScreen({ name: 'buddies', from: 'map' })} onTitle={() => setScreen({ name: 'title' })}
        />
      )
    case 'buddies':
      return (
        <Buddies
          progress={progress} backTo={screen.from === 'title' ? 'Menu' : 'Worlds'} onBack={() => setScreen({ name: screen.from })}
          onToggle={(id, inBand) => update({
            ...progress,
            resting: inBand ? progress.resting.filter((resting) => resting !== id) : [...progress.resting, id],
          })}
        />
      )
    case 'play': {
      const { song, attempt } = screen
      return (
        <Play
          key={`${song.id}-${attempt}`} song={song} band={bandFor(progress)} startPoints={progress.points}
          hint={hintFor(song, progress)}
          onFinish={(tally) => finish(song, tally)} onRestart={() => play(song)} onLeave={openMap}
        />
      )
    }
    case 'results': {
      const { song, outcome } = screen
      const candidate = SONGS[SONGS.indexOf(song) + 1]
      const nextSong = candidate && isWorldUnlocked(worldById(candidate.world), progress.points) ? candidate : undefined
      return <Results song={song} outcome={outcome} nextSong={nextSong} onReplay={() => play(song)} onPlay={play} onMap={openMap} />
    }
  }
}
