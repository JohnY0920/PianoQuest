import { useEffect, useState } from 'react'
import { WORLDS, type WorldId } from '@/data/worlds'
import { audio } from '@/game/audio'
import type { Difficulty } from '@/game/chart'
import type { Tally } from '@/game/judge'
import { alreadyPlaying, loadPaidPass, savePaidPass } from '@/game/pay'
import { bandFor, bestKey, buyInstrument, equipInstrument, finishSong, isSongUnlocked, isWorldUnlocked, loadProgress, saveProgress, type Progress, type SongOutcome } from '@/game/progress'
import { POP_SONGS, songsInWorld, type Song } from '@/game/songs'
import { hardParts, sliceSong, type HardPart } from '@/game/training'
import { spendPianoBuddy } from '@/game/pianoBuddy'
import { Buddies } from '@/screens/Buddies'
import { GameChat } from '@/screens/GameChat'
import { PianoBuddy } from '@/screens/PianoBuddy'
import { BuddyTracker, PopList, TrainingList } from '@/screens/Lists'
import { NameScreen } from '@/screens/Name'
import { PayScreen } from '@/screens/Pay'
import { Play } from '@/screens/Play'
import { Results } from '@/screens/Results'
import { Shop } from '@/screens/Shop'
import { Title } from '@/screens/Title'
import { WorldMap } from '@/screens/WorldMap'

type Screen =
  | { name: 'title' | 'map' | 'pop' | 'training' | 'tracker' }
  | { name: 'pianoBuddy' | 'chat' | 'shop' }
  | { name: 'buddies'; from: 'title' | 'map' }
  | { name: 'play'; song: Song; difficulty: Difficulty; attempt: number; practice?: { parts: HardPart[]; index: number; full: Song } }
  | { name: 'results'; song: Song; outcome: SongOutcome; difficulty: Difficulty }

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  const [freePlayer] = useState(alreadyPlaying)
  const [paid, setPaid] = useState(false)
  const [payChecked, setPayChecked] = useState(() => alreadyPlaying())
  const [screen, setScreen] = useState<Screen>({ name: 'title' })
  const [saveFailed, setSaveFailed] = useState(false)
  const [picked, setPicked] = useState<Song | null>(null)
  const [world, setWorld] = useState<WorldId>(
    () => WORLDS.findLast((candidate) => isWorldUnlocked(candidate, progress.best))!.id,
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

  useEffect(() => {
    if (freePlayer) return
    const sessionId = new URLSearchParams(window.location.search).get('session_id')
    const finish = (session: string, receipt: string) => {
      savePaidPass({ sessionId: session, receipt })
      setPaid(true)
      setPayChecked(true)
      window.history.replaceState({}, '', window.location.pathname)
    }
    const checkSaved = async () => {
      const saved = loadPaidPass()
      if (!saved) {
        setPayChecked(true)
        return
      }
      const response = await fetch('/api/pay/check', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(saved),
      })
      const body = await response.json() as { paid?: boolean }
      setPaid(Boolean(body.paid))
      setPayChecked(true)
    }
    if (!sessionId) {
      void checkSaved().catch(() => setPayChecked(true))
      return
    }
    void fetch(`/api/pay/verify?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (response) => {
        const body = await response.json() as { sessionId?: string; receipt?: string }
        if (response.ok && body.sessionId && body.receipt) finish(body.sessionId, body.receipt)
        else await checkSaved()
      })
      .catch(() => setPayChecked(true))
  }, [freePlayer])

  const setMuted = (muted: boolean) => update({ ...progress, muted })
  const openMap = () => setScreen({ name: 'map' })
  const openHome = () => setScreen({ name: 'title' })

  const play = (song: Song, difficulty: Difficulty = 'medium', practice?: { parts: HardPart[]; index: number; full: Song }) => {
    if (!practice && !isSongUnlocked(song, progress.best)) return
    audio.start()
    if (song.world !== 'pop') setWorld(song.world)
    setScreen((current) => ({
      name: 'play', song, difficulty, practice,
      attempt: current.name === 'play' ? current.attempt + 1 : 0,
    }))
  }

  const startTraining = (song: Song) => {
    const difficulty: Difficulty = song.world === 'pop' ? 'medium' : 'medium'
    const misses = progress.misses[bestKey(song, difficulty)] ?? progress.misses[song.id] ?? []
    const parts = hardParts(song, misses, difficulty)
    if (!parts.length) {
      play(song, difficulty)
      return
    }
    play(sliceSong(song, parts[0]), difficulty, { parts, index: 0, full: song })
  }

  const finish = (song: Song, difficulty: Difficulty, tally: Tally, misses: number[]) => {
    if (screen.name === 'play' && screen.practice) {
      const { parts, index, full } = screen.practice
      if (misses.length) {
        play(sliceSong(full, parts[index]), difficulty, screen.practice)
        return
      }
      const next = index + 1
      if (next < parts.length) {
        play(sliceSong(full, parts[next]), difficulty, { parts, index: next, full })
        return
      }
      setScreen({ name: 'training' })
      return
    }
    const result = finishSong(progress, song, tally, misses, difficulty)
    update(result.progress)
    const newest = result.outcome.newWorlds.at(-1)
    if (newest) setWorld(newest.id)
    setScreen({ name: 'results', song, outcome: result.outcome, difficulty })
  }

  if (!freePlayer && !payChecked) return null
  if (!freePlayer && !paid) {
    return <PayScreen onPaid={(sessionId, receipt) => {
      savePaidPass({ sessionId, receipt })
      setPaid(true)
    }} />
  }
  if (!progress.name) return <NameScreen onSave={(name) => update({ ...progress, name })} />

  switch (screen.name) {
    case 'title':
      return (
        <Title
          progress={progress} onStart={openMap} onMute={setMuted}
          onBuddies={() => setScreen({ name: 'buddies', from: 'title' })}
          onPop={() => setScreen({ name: 'pop' })}
          onTraining={() => setScreen({ name: 'training' })}
          onTracker={() => setScreen({ name: 'tracker' })}
          onPianoBuddy={() => setScreen({ name: 'pianoBuddy' })}
          onChat={() => setScreen({ name: 'chat' })}
          onShop={() => setScreen({ name: 'shop' })}
        />
      )
    case 'map':
      return (
        <WorldMap
          progress={progress} world={world === 'pop' ? 'forest' : world} saveFailed={saveFailed} onWorld={setWorld} onPlay={(song) => play(song)} onMute={setMuted}
          onBuddies={() => setScreen({ name: 'buddies', from: 'map' })} onHome={openHome}
        />
      )
    case 'pop':
      return <PopList progress={progress} picked={picked} onPick={setPicked} onPlay={(song, difficulty) => play(song, difficulty)} onHome={openHome} />
    case 'training':
      return <TrainingList progress={progress} onPlay={startTraining} onHome={openHome} />
    case 'tracker':
      return <BuddyTracker progress={progress} onHome={openHome} />
    case 'pianoBuddy':
      return (
        <PianoBuddy
          progress={progress}
          onAsk={() => {
            const visit = spendPianoBuddy(progress)
            if (visit.allowed) update(visit.progress)
            return visit.allowed
          }}
          onHome={openHome}
        />
      )
    case 'chat':
      return <GameChat name={progress.name} onHome={openHome} />
    case 'shop':
      return (
        <Shop
          progress={progress}
          onBuy={(id) => {
            const next = buyInstrument(progress, id)
            if (next) update(next)
          }}
          onHome={openHome}
        />
      )
    case 'buddies':
      return (
        <Buddies
          progress={progress} backTo={screen.from === 'title' ? 'Home screen' : 'Worlds'} onBack={() => setScreen({ name: screen.from })}
          onToggle={(id, inBand) => {
            if (inBand && bandFor(progress).length >= 5) return
            update({
              ...progress,
              resting: inBand ? progress.resting.filter((resting) => resting !== id) : [...progress.resting, id],
            })
          }}
          onEquip={(id, gear) => update(equipInstrument(progress, id, gear))}
        />
      )
    case 'play': {
      const { song, attempt, difficulty, practice } = screen
      return (
        <Play
          key={`${song.id}-${difficulty}-${attempt}`} song={song} difficulty={difficulty} band={bandFor(progress)} gear={progress.gear} startPoints={progress.points}
          hint={practice ? `Hard part ${practice.index + 1} of ${practice.parts.length}. Play it with no Wrong.` : 'Press A, S, D or F when a block lands on the rope. Hold the long ones!'}
          onFinish={(tally, misses) => finish(song, difficulty, tally, misses)}
          onRestart={() => play(song, difficulty, practice)}
          onLeave={() => setScreen({ name: practice ? 'training' : song.world === 'pop' ? 'pop' : 'map' })}
          onHome={openHome}
        />
      )
    }
    case 'results': {
      const { song, outcome, difficulty } = screen
      const list = song.world === 'pop' ? POP_SONGS : WORLDS.flatMap((item) => songsInWorld(item.id))
      const candidate = list[list.findIndex((item) => item.id === song.id) + 1]
      const nextSong = candidate && isSongUnlocked(candidate, progress.best) ? candidate : undefined
      return (
        <Results
          song={song} outcome={outcome} nextSong={nextSong}
          onReplay={() => play(song, difficulty)} onPlay={(next) => play(next, difficulty)}
          onMap={() => setScreen({ name: song.world === 'pop' ? 'pop' : 'map' })} onHome={openHome}
        />
      )
    }
  }
}
