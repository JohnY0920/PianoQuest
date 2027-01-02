# Piano Quest

A kawaii Japanese festival piano game for the browser. It is a rhythm game: notes fall in time with the song, and you hit them with A, S, D and F. "Perfect!", "OK" or "Wrong" floats up and points raise your level. The next world song opens after 2 or 3 stars on the song before it. Each world ends with a monster song. The monster shows up while you play it. Get 2 or 3 stars and the monster is defeated, and that world's buddy joins your band.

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
- Each world is a little harder than the one before it: notes fall a little faster, and later worlds add more drum notes and pairs. The worlds from Tea Garden onward stay easier than the old later worlds.
- You can't fail a song. 80% of the possible points earns 3 stars, and 50% earns 2.
- Level 2 takes 2,000 points, and each level after that takes 500 more than the one before.
- Esc pauses. **Home screen** is in the pause menu, on the world map and after each song.
- A new player pays $5 before the game asks for a name. A device that already has a saved game stays free. Card payment uses Stripe. On this computer, with no Stripe key, the pay screen uses a test payment and charges no real money. The live site needs `STRIPE_SECRET_KEY` before a new player can pay.
- After that, the game asks for an email and sends a 6-digit code. The email keeps the payment or the free saved game, plus the name, stars, points, and buddies, so the same player can open the game on another device. **I already have an account** on the pay screen restores that email. The live site needs `RESEND_API_KEY` before it can send the code. `RESEND_FROM` can set the sender after the domain is verified in Resend. On this computer, with no Resend key, the code is shown on the screen.
- **Pop** lists 30 original songs. Each one can be played on easy, medium or hard.
- **Training** plays the hard parts of songs that do not have 3 stars yet, and repeats a part until it has no Wrong.
- **Piano buddy** is a chat with Momo, a cute piano, on the home screen. Opening it does not use a turn. Each message you send uses one of 3 chats a day. Momo tells you which song to play next and which song to practise. After 3 messages, Momo says to come back tomorrow.
- **Buddy tracker** lists every buddy and the monster song you need to beat to get them.
- **Buddies** shows the buddies you have met and the ones still unknown. Only 5 buddies can play in the band. Pia stays the host and does not count. If the band already has 5, a new buddy waits in the inventory. Swap them on the Buddies screen.
- **Game chat** is on the home screen. Join a room with a code of 4 to 8 letters or numbers. Other players who use the same code can see the messages, and the room stays there later. Each message shows the player’s game name.
- **Shop** sells 8 new instruments for 45,000 to 50,000 points. Buy one once. Each buddy keeps their starting instrument for free and can learn 2 shop instruments. Switch instruments on the Buddies screen. The sound and the picture both change.
- There are 15 secret pop buddies. The first joins after 2 or 3 stars on 1 pop song on medium or hard. Each later buddy needs 2 more of those songs. The last one needs 29 songs. Easy does not count, and the same song counts once.
- A monster song keeps its points when you get 2 or 3 stars. With 1 star, the monster wins and those points do not count.

Every world uses A S D F. The third song is the monster song.

| World | Opens after | Songs | Buddy |
| --- | --- | --- | --- |
| Sakura Forest | The start | Sakura Sakura, Donguri Korokoro, Hotaru no Hikari | Kon the fox |
| Dragon Palace Sea | Hotaru no Hikari | Urashima Taro, Soran Bushi, Umi no Komoriuta | Tako the octopus |
| Wagashi Town | Umi no Komoriuta | Chatsumi, Momotaro, Ame no Machi | Mochi the rice cake |
| Mount Fuji Festival | Ame no Machi | Fuji no Yama, Mura Matsuri, Kemuri no Uta | Doron the dragon |
| Tea Garden | Kemuri no Uta | Ocha no Niwa, Yunomi no Uta, Chanoma no Mori | Neko the tea cat |
| Panda Hill | Chanoma no Mori | Panda no Oka, Take no Pan, Panda no Mamorigami | Pan the panda |
| Koi Pond | Panda no Mamorigami | Koi no Ike, Mizu no Wa, Koi no Mamorigami | Koi the koi |
| Rice Field | Koi no Mamorigami | Tanbo no Uta, Ine no Kaze, Tanbo no Mamorigami | Suzume the sparrow |
| Onsen Village | Tanbo no Mamorigami | Onsen no Yu, Yuge no Michi, Onsen no Mamorigami | Saru the monkey |
| Star Festival | Onsen no Mamorigami | Tanabata no Yoru, Hoshi no Negai, Tanabata no Mamorigami | Tsuru the crane |
| Violin Garden | Tanabata no Mamorigami | Ode to Joy, Minuet in G, Eine kleine Nachtmusik | Vivi the violin |
| Bell Tower | Eine kleine Nachtmusik | Canon in D, Musette, Spring | Rin the bell |
| Drum Yard | Spring | Turkish March, Für Elise, Mountain King | Boom the drum |
| Flute Meadow | Mountain King | Swan Lake, William Tell, Blue Danube | Pip the flute |
| Harp Bridge | Blue Danube | Morning Mood, Humoresque, Jesu, Joy | Haru the harp |
| Trumpet Stage | Jesu, Joy | Prelude in C, Surprise Symphony, Largo | Tada the trumpet |
| Cello Hall | Largo | Träumerei, Bridal Chorus, Habanera | Lolo the cello |
| Accordion Path | Habanera | Gymnopédie, Clair de Lune, Flight of the Bumblebee | Addi the accordion |
| Guitar Square | Flight of the Bumblebee | The Entertainer, Maple Leaf Rag, Hungarian Dance | Gigi the guitar |
| Piano Concert Hall | Hungarian Dance | Moonlight Sonata, Symphony No. 5, Ode Finale | Forte the piano |
| Great Wall | Ode Finale | Jasmine Flower, Purple Bamboo, Fengyang Flower Drum | Mei the red panda |
| Palace Courtyard | Fengyang Flower Drum | Plum Blossom Melody, Yangguan Pass, Hundred Birds | Bao the lion |
| Li River | Hundred Birds | Fisherman Song, High Mountain Flowing Water, Li River Moon | Yu the cormorant |
| Tea Mountain | Li River Moon | Tea Picking Song, Mountain Song, Spring Tea | Hua the goat |
| Moon Gate Garden | Spring Tea | Autumn Moon, Cloud Ladder, Moon Gate | Yan the swallow |
| Lantern Street | Moon Gate | Lantern Song, Lantern Riddle, Night Fair | Mao the cat |
| Dragon Boat River | Night Fair | Dragon Boat Beat, River Drum, Boat Race | Long the little dragon |
| Silk Road | Boat Race | Silk Road Song, Camel Bell, Desert Moon | Tuo the camel |
| Temple Bell Hill | Desert Moon | Temple Bell, Incense Path, Hilltop Bell | Yang the ram |
| Moon Festival | Hilltop Bell | Mooncake Song, Moon Rabbit, Full Moon Finale | Yue the moon rabbit |

The world map labels the first 10 worlds Planet 1, the next 10 worlds Planet 2, and the last 10 worlds Planet 3. Part two opens after 2 or 3 stars on Tanabata no Mamorigami. Those worlds are instrument places, and the songs are simplified public-domain classical pieces. Planet 3 opens after 2 or 3 stars on Ode Finale. Those worlds are Chinese places with Chinese music, and the songs are simplified traditional Chinese melodies.

Progress is saved in the browser's local storage. After the player confirms an email, the same progress is also saved online, so another device can open it with that email and a code. Game chat rooms are saved online, so other players can see them.

## How it works

- `src/game/songs.ts` holds the melodies and chords in a small text notation. Part one uses traditional tunes and school songs first published between the Edo period and 1921. Part two uses simplified public-domain classical pieces, in `src/game/classicalSongs.ts`. Planet 3 uses simplified traditional Chinese melodies, in `src/game/chinaSongs.ts`.
- `api/chat.ts` keeps game chat rooms. Local play stores them in `.data/chat`. The live site stores them in Vercel Blob.
- `src/game/player.ts` runs a song on the Web Audio clock. The falling notes, the scoring and the band all read time from it, so they stay in step.
- `src/game/chart.ts` turns each melody into notes for the lanes: which key, which notes are held, and where pairs and drum notes go. Lanes follow the shape of the tune.
- `src/game/judge.ts` scores presses and holds, and `src/game/progress.ts` handles levels, unlocks and saving.
- `src/game/arrange.ts` writes the backing track, adding a part for each buddy in the band.
- `src/game/audio.ts` synthesizes every sound. There are no audio files.
- `src/components/art/` contains the characters and scenery, drawn as SVG.

To add a song, add an entry to `SOURCES` in `src/game/songs.ts`. Its chart is made from the melody. The tests check that its bars add up and that the chart is playable.
