# Piano Quest

A kawaii Japanese festival piano game for the browser. It is a rhythm game: notes fall in time with the song, and you hit them with A, S, D and F. "Perfect!", "OK" or "Wrong" floats up, points raise your level, and levels open new worlds. Each world ends with a monster song. The monster shows up while you play it. Get 2 or 3 stars and the monster is defeated, and that world's buddy joins your band.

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

- Each lane has its own key: **A S D F**. Press it when a block in that lane lands on the rope above the piano. On a touch screen, tap the piano keys.
- Squares are quick notes. Long blocks are held: keep the key down until the whole block has slid into the piano. Letting go early is Wrong, and letting go late is fine.
- From Wagashi Town on, some notes come in pairs. Press both keys together.
- Within 0.08 seconds is Perfect (100 points). Within 0.18 seconds is OK (50 points). A wrong key or a missed note is Wrong (0 points). Holding a note to the end scores another Perfect.
- Each world is a little harder than the one before it: notes fall a little faster, and later worlds add more drum notes and pairs. Moon Rabbit Sky and the worlds after it stay easier than they used to be.
- You can't fail a song. 80% of the possible points earns 3 stars, and 50% earns 2.
- Level 2 takes 2,000 points, and each level after that takes 500 more than the one before.
- Esc pauses. **Home screen** is in the pause menu, on the world map and after each song.
- The first time you open the game, it asks for your name and remembers it on this device. There is no verification code.
- **Pop** lists 30 original songs. Each one can be played on easy, medium or hard.
- **Training** plays the hard parts of songs that do not have 3 stars yet, and repeats a part until it has no Wrong.
- **Piano buddy** is a chat with Momo, a cute piano, on the home screen. Opening it does not use a turn. Each message you send uses one of 3 chats a day. Momo tells you which song to play next and which song to practise. After 3 messages, Momo says to come back tomorrow.
- **Buddy tracker** lists every buddy and the monster song you need to beat to get them.
- **Buddies** shows the buddies you have met and the ones still unknown.
- Mimi the kitten is a secret buddy. She joins when you get 2 or 3 stars on any pop song on medium. Easy and hard do not unlock her.
- A monster song keeps its points when you get 2 or 3 stars. With 1 star, the monster wins and those points do not count.

Every world uses A S D F. The third song is the monster song.

| World | Opens at | Songs | Buddy |
| --- | --- | --- | --- |
| Sakura Forest | Level 1 | Sakura Sakura, Donguri Korokoro, Hotaru no Hikari | Kon the fox |
| Dragon Palace Sea | Level 2 | Urashima Taro, Soran Bushi, Umi no Komoriuta | Tako the octopus |
| Wagashi Town | Level 3 | Chatsumi, Momotaro, Ame no Machi | Mochi the rice cake |
| Mount Fuji Festival | Level 4 | Fuji no Yama, Mura Matsuri, Kemuri no Uta | Doron the dragon |
| Moon Rabbit Sky | Level 5 | Usagi, Kojo no Tsuki, Hoshi no Komoriuta | Tsuki the moon rabbit |
| Bamboo Grove | Level 6 | Take no Michi, Sasa no Yume, Take no Mamorigami | Suzu the tanuki |
| Lantern Night | Level 7 | Akari no Yoru, Cho no Mai, Akari no Mamorigami | Cho the butterfly |
| Snow Village | Level 8 | Yuki no Asa, Fuyu no Komichi, Yuki no Mamorigami | Yuki the snow bunny |
| Firework Bay | Level 9 | Hanabi no Uta, Natsu no Sora, Hanabi no Mamorigami | Hana the sparrow |
| Star Festival | Level 10 | Tanabata, Negai no Ito, Hoshi no Mamorigami | Hoshi the star child |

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
