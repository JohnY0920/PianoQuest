# Piano Quest

A kawaii Japanese festival piano game for the browser. It is a rhythm game: notes fall in time with the song, and you hit them with A, S, D and F. Harder worlds add J, K, L and ; for your right hand. "Perfect!", "OK" or "Wrong" floats up, points raise your level, and levels unlock new worlds and instrument buddies who play along with you.

## Run it

You need Node.js 22 or newer.

```bash
npm install
npm run dev      # then open the address it prints
npm test         # scoring, levels, saving and song checks
npm run lint
npm run build    # production files in dist/
```

## How to play

- Each lane has its own key. Press it when a block in that lane lands on the rope above the piano. The first two worlds use **A S D F**, Wagashi Town adds **J K**, and the last two worlds add **L ;**. On a touch screen, tap the piano keys.
- Squares are quick notes. Long blocks are held: keep the key down until the whole block has slid into the piano. Letting go early is Wrong, and letting go late is fine.
- From Wagashi Town on, some notes come in pairs. Press both keys together, one with each hand.
- Within 0.08 seconds is Perfect (100 points). Within 0.18 seconds is OK (50 points). A wrong key or a missed note is Wrong (0 points). Holding a note to the end scores another Perfect.
- Later worlds fall faster and add more drum notes between the notes of the tune.
- You can't fail a song. 80% of the possible points earns 3 stars, and 50% earns 2.
- Level 2 takes 2,000 points, and each level after that takes 500 more than the one before.
- Esc pauses. **Home screen** is in the pause menu, on the world map and after each song.
- **Buddies** on the home screen shows the buddies you have met and the ones still unknown.

| World | Opens at | Keys | Songs | Buddy | Joins at |
| --- | --- | --- | --- | --- | --- |
| Sakura Forest | Level 1 | A S D F | Sakura Sakura, Donguri Korokoro | Kon the fox, flute | Level 2 |
| Dragon Palace Sea | Level 3 | A S D F | Urashima Taro, Soran Bushi | Tako the octopus, shamisen | Level 4 |
| Wagashi Town | Level 5 | A S D F J K | Chatsumi, Momotaro | Mochi the rice cake, xylophone | Level 6 |
| Mount Fuji Festival | Level 7 | A S D F J K L ; | Fuji no Yama, Mura Matsuri | Doron the dragon, taiko | Level 8 |
| Moon Rabbit Sky | Level 9 | A S D F J K L ; | Usagi, Kojo no Tsuki | Tsuki the moon rabbit, koto | Level 10 |

Progress is saved in the browser's local storage, on that device only.

## How it works

- `src/game/songs.ts` holds the melodies and chords in a small text notation. The songs are traditional tunes and school songs first published between the Edo period and 1921, in simplified arrangements.
- `src/game/player.ts` runs a song on the Web Audio clock. The falling notes, the scoring and the band all read time from it, so they stay in step.
- `src/game/chart.ts` turns each melody into notes for the lanes: which key, which notes are held, and where pairs and drum notes go. Lanes follow the shape of the tune.
- `src/game/judge.ts` scores presses and holds, and `src/game/progress.ts` handles levels, unlocks and saving.
- `src/game/arrange.ts` writes the backing track, adding a part for each buddy in the band.
- `src/game/audio.ts` synthesizes every sound. There are no audio files.
- `src/components/art/` contains the characters and scenery, drawn as SVG.

To add a song, add an entry to `SOURCES` in `src/game/songs.ts`. Its chart is made from the melody. The tests check that its bars add up and that the chart is playable.
