import type { SongSource } from './songs'

const song = (
  id: string,
  title: string,
  japanese: string,
  meaning: string,
  credit: string,
  world: SongSource['world'],
  bpm: number,
  melody: string,
  harmony: string,
  monster = false,
): SongSource => ({ id, title, japanese, meaning, credit, world, bpm, melody, harmony, ...(monster ? { monster: true } : {}) })

const C = 'C:4 | G:4 | Am:4 | F:4 | C:4 | G:4 | F:4 | C:4'
const G = 'G:4 | D:4 | Em:4 | C:4 | G:4 | D:4 | C:4 | G:4'
const D = 'D:4 | A:4 | Bm:4 | G:4 | D:4 | A:4 | G:4 | D:4'
const F = 'F:4 | C:4 | Dm:4 | A#:4 | F:4 | C:4 | A#:4 | F:4'
const A = 'A:4 | E:4 | F#m:4 | D:4 | A:4 | E:4 | D:4 | A:4'

/** Simplified public-domain classical melodies for part two. */
export const CLASSICAL_SOURCES: SongSource[] = [
  song('ode', 'Ode to Joy', 'よろこびのうた', 'Beethoven’s happy theme', 'Beethoven, 1824', 'notea', 108,
    'E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | E4:1.5 D4:0.5 D4:2 | E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | D4:1.5 C4:0.5 C4:2', C),
  song('minuet', 'Minuet in G', 'ト長調のメヌエット', 'A small dance in G', 'Petzold, 1725', 'notea', 112,
    'D5:1 G4:1 A4:1 B4:1 | C5:1 D5:1 G4:1 G4:1 | E5:1 C5:1 D5:1 E5:1 | F#5:1.5 G5:0.5 G4:2 | A4:1 B4:1 C5:1 A4:1 | B4:1 G4:1 A4:1 F#4:1 | G4:1 D4:1 E4:1 F#4:1 | G4:1.5 D4:0.5 G4:2', G),
  song('nacht', 'Eine kleine Nachtmusik', 'アイネ・クライネ', 'Mozart’s little night music', 'Mozart, 1787', 'notea', 120,
    'G4:1 D5:1 G4:1 D5:1 | G4:1 D5:1 G4:1 B4:1 | D5:1 C5:1 B4:1 A4:1 | G4:1.5 D4:0.5 G4:2 | A4:1 D5:1 A4:1 F#4:1 | G4:1 B4:1 D5:1 G5:1 | F#5:1 E5:1 D5:1 C5:1 | B4:1.5 A4:0.5 G4:2', G, true),

  song('canon', 'Canon in D', 'カノン', 'Pachelbel’s repeating tune', 'Pachelbel, 1680', 'notes', 97,
    'F#5:1 E5:1 D5:1 C#5:1 | B4:1 A4:1 B4:1 C#5:1 | D5:1 C#5:1 B4:1 A4:1 | G4:1.5 F#4:0.5 F#4:2 | E4:1 F#4:1 G4:1 A4:1 | B4:1 A4:1 G4:1 F#4:1 | E4:1 D4:1 E4:1 F#4:1 | D4:1.5 A4:0.5 D4:2', D),
  song('musette', 'Musette', 'ミュゼット', 'A gentle Bach dance', 'Bach, 1725', 'notes', 104,
    'D5:1 E5:1 F#5:1 D5:1 | G5:1 F#5:1 E5:1 D5:1 | C#5:1 D5:1 E5:1 C#5:1 | D5:1.5 A4:0.5 D5:2 | F#5:1 E5:1 D5:1 C#5:1 | B4:1 C#5:1 D5:1 E5:1 | F#5:1 E5:1 D5:1 C#5:1 | D5:1.5 A4:0.5 D4:2', D),
  song('spring', 'Spring', '春', 'Vivaldi’s spring song', 'Vivaldi, 1725', 'notes', 116,
    'E5:1 E5:1 E5:1 D5:1 | C#5:1 B4:1 A4:1 B4:1 | C#5:1 D5:1 E5:1 C#5:1 | A4:1.5 E4:0.5 A4:2 | B4:1 C#5:1 D5:1 E5:1 | F#5:1 E5:1 D5:1 C#5:1 | B4:1 A4:1 B4:1 C#5:1 | A4:1.5 E4:0.5 A4:2', A, true),

  song('rondo', 'Turkish March', 'トルコ行進曲', 'Mozart’s bright march', 'Mozart, 1783', 'noted', 124,
    'B4:1 A4:1 G#4:1 A4:1 | C5:1 D5:1 C5:1 B4:1 | A4:1 G#4:1 A4:1 B4:1 | A4:1.5 E4:0.5 A4:2 | C5:1 B4:1 A4:1 G#4:1 | A4:1 C5:1 E5:1 D5:1 | C5:1 B4:1 A4:1 G#4:1 | A4:1.5 E4:0.5 A4:2', A),
  song('elise', 'Für Elise', 'エリーゼのために', 'Beethoven’s famous opening', 'Beethoven, 1810', 'noted', 100,
    'E5:1 D#5:1 E5:1 D#5:1 | E5:1 B4:1 D5:1 C5:1 | A4:1 C4:1 E4:1 A4:1 | B4:1.5 E4:0.5 B4:2 | E5:1 D#5:1 E5:1 D#5:1 | E5:1 B4:1 D5:1 C5:1 | A4:1 C4:1 E4:1 A4:1 | B4:1.5 A4:0.5 A4:2', A),
  song('mountain', 'Mountain King', '山の魔王', 'Grieg’s marching hall', 'Grieg, 1875', 'noted', 118,
    'A4:1 B4:1 C5:1 D5:1 | E5:1 C5:1 E5:1 E5:1 | D#5:1 B4:1 D#5:1 D#5:1 | E5:1.5 C5:0.5 A4:2 | A4:1 B4:1 C5:1 D5:1 | E5:1 C5:1 E5:1 A5:1 | G5:1 E5:1 G5:1 E5:1 | D5:1.5 B4:0.5 A4:2', A, true),

  song('swan', 'Swan Lake', '白鳥の湖', 'Tchaikovsky’s swan theme', 'Tchaikovsky, 1876', 'notef', 92,
    'B4:1 E5:1 G5:1 F#5:1 | E5:1 B4:1 E5:1 G5:1 | F#5:1 E5:1 D#5:1 B4:1 | E5:1.5 B4:0.5 E4:2 | G5:1 F#5:1 E5:1 D#5:1 | E5:1 B4:1 G4:1 B4:1 | E5:1 G5:1 F#5:1 E5:1 | D#5:1.5 B4:0.5 E4:2', 'E:4 | B:4 | C:4 | E:4 | E:4 | B:4 | C:4 | E:4'),
  song('tell', 'William Tell', 'ウィリアム・テル', 'Rossini’s galloping finale', 'Rossini, 1829', 'notef', 128,
    'E4:1 E4:1 E4:1 G4:1 | C5:1 C5:1 B4:1 G4:1 | E4:1 E4:1 E4:1 G4:1 | C5:1.5 B4:0.5 C5:2 | D5:1 C5:1 B4:1 A4:1 | G4:1 A4:1 B4:1 G4:1 | E4:1 G4:1 C5:1 E5:1 | D5:1.5 B4:0.5 C5:2', C),
  song('danube', 'Blue Danube', '美しく青きドナウ', 'Strauss’s waltz', 'Strauss, 1866', 'notef', 110,
    'D4:1 F#4:1 A4:1 A4:1 | A4:1 F#4:1 D4:1 D4:1 | E4:1 G4:1 B4:1 B4:1 | A4:1.5 F#4:0.5 D4:2 | D5:1 D5:1 C#5:1 B4:1 | A4:1 F#4:1 D4:1 E4:1 | F#4:1 A4:1 D5:1 C#5:1 | B4:1.5 A4:0.5 D4:2', D, true),

  song('morning', 'Morning Mood', '朝', 'Grieg’s sunrise', 'Grieg, 1875', 'notas', 88,
    'G4:1 E4:1 D4:1 C4:1 | D4:1 E4:1 G4:1 E4:1 | D4:1 C4:1 D4:1 E4:1 | G4:1.5 E4:0.5 C4:2 | A4:1 G4:1 E4:1 D4:1 | E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 C4:1 D4:1 | E4:1.5 D4:0.5 C4:2', C),
  song('humor', 'Humoresque', 'ユモレスク', 'Dvořák’s smiling tune', 'Dvořák, 1894', 'notas', 106,
    'G4:1 E4:1 G4:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 A4:1 G4:1 E4:1 | D4:1.5 E4:0.5 C4:2 | E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 E4:1 G4:1 | A4:1 G4:1 E4:1 D4:1 | C4:1.5 E4:0.5 C4:2', C),
  song('jesu', 'Jesu, Joy', '主よ、人の望みの喜びよ', 'Bach’s flowing joy', 'Bach, 1723', 'notas', 84,
    'G4:1 A4:1 B4:1 D5:1 | C5:1 B4:1 A4:1 G4:1 | A4:1 B4:1 C5:1 A4:1 | B4:1.5 G4:0.5 G4:2 | D5:1 B4:1 G4:1 A4:1 | B4:1 D5:1 G5:1 D5:1 | C5:1 B4:1 A4:1 G4:1 | A4:1.5 F#4:0.5 G4:2', G, true),

  song('prelude', 'Prelude in C', 'ハ長調の前奏曲', 'Bach’s calm prelude', 'Bach, 1722', 'notdf', 80,
    'C4:1 E4:1 G4:1 C5:1 | E5:1 C5:1 G4:1 E4:1 | D4:1 F4:1 A4:1 D5:1 | F5:1.5 D5:0.5 A4:2 | G4:1 B4:1 D5:1 G5:1 | F5:1 D5:1 B4:1 G4:1 | C5:1 G4:1 E4:1 C4:1 | E4:1.5 G4:0.5 C4:2', C),
  song('surprise', 'Surprise Symphony', 'びっくりシンフォニー', 'Haydn’s sudden loud note', 'Haydn, 1791', 'notdf', 102,
    'C4:1 C4:1 E4:1 E4:1 | G4:1 G4:1 E4:1 E4:1 | F4:1 F4:1 D4:1 D4:1 | G4:1.5 F4:0.5 E4:2 | C5:1 G4:1 E4:1 C4:1 | D4:1 F4:1 A4:1 G4:1 | E4:1 C4:1 D4:1 F4:1 | E4:1.5 D4:0.5 C4:2', C),
  song('largo', 'Largo', 'ラルゴ', 'Dvořák’s wide melody', 'Dvořák, 1893', 'notdf', 76,
    'E4:1 G4:1 A4:1 G4:1 | E4:1 D4:1 E4:1 G4:1 | A4:1 C5:1 A4:1 G4:1 | E4:1.5 D4:0.5 C4:2 | G4:1 A4:1 C5:1 A4:1 | G4:1 E4:1 D4:1 E4:1 | G4:1 E4:1 D4:1 C4:1 | D4:1.5 E4:0.5 C4:2', C, true),

  song('dream', 'Träumerei', 'トロイメライ', 'Schumann’s daydream', 'Schumann, 1838', 'notad', 72,
    'F4:1 A4:1 C5:1 A4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 F4:1 A4:1 C5:1 | A4:1.5 G4:0.5 F4:2 | D5:1 C5:1 A4:1 G4:1 | F4:1 A4:1 C5:1 D5:1 | C5:1 A4:1 G4:1 F4:1 | E4:1.5 G4:0.5 F4:2', F),
  song('bridal', 'Bridal Chorus', '結婚行進曲', 'Wagner’s wedding march', 'Wagner, 1850', 'notad', 90,
    'C4:1 F4:1 F4:1 F4:1 | G4:1 A4:1 A4:1 G4:1 | F4:1 A4:1 C5:1 A4:1 | G4:1.5 F4:0.5 F4:2 | C5:1 A4:1 F4:1 G4:1 | A4:1 C5:1 D5:1 C5:1 | A4:1 G4:1 F4:1 E4:1 | F4:1.5 G4:0.5 F4:2', F),
  song('habanera', 'Habanera', 'ハバネラ', 'Bizet’s swaying song', 'Bizet, 1875', 'notad', 98,
    'D4:1 D4:1 C#4:1 C4:1 | D4:1 F4:1 A4:1 F4:1 | E4:1 D4:1 C#4:1 D4:1 | A4:1.5 F4:0.5 D4:2 | F4:1 A4:1 D5:1 A4:1 | F4:1 E4:1 D4:1 C#4:1 | D4:1 E4:1 F4:1 A4:1 | G4:1.5 E4:0.5 D4:2', 'D:4 | D:4 | A:4 | D:4 | D:4 | A:4 | D:4 | D:4', true),

  song('gymno', 'Gymnopédie', 'ジムノペディ', 'Satie’s slow walk', 'Satie, 1888', 'notesf', 70,
    'F#4:1 A4:1 C#5:1 A4:1 | B4:1 A4:1 F#4:1 E4:1 | D4:1 F#4:1 A4:1 B4:1 | A4:1.5 F#4:0.5 D4:2 | E4:1 F#4:1 A4:1 C#5:1 | B4:1 A4:1 F#4:1 D4:1 | E4:1 F#4:1 A4:1 F#4:1 | E4:1.5 C#4:0.5 D4:2', D),
  song('clair', 'Clair de Lune', '月の光', 'Debussy’s moonlight', 'Debussy, 1905', 'notesf', 68,
    'F4:1 A#4:1 C5:1 A#4:1 | G#4:1 F4:1 D#4:1 C4:1 | D#4:1 F4:1 G#4:1 C5:1 | A#4:1.5 G#4:0.5 F4:2 | C5:1 A#4:1 G#4:1 F4:1 | D#4:1 F4:1 G#4:1 A#4:1 | C5:1 G#4:1 F4:1 D#4:1 | F4:1.5 C4:0.5 F4:2', 'C#:4 | G#:4 | C#:4 | F#:4 | C#:4 | G#:4 | C#:4 | C#:4'),
  song('bumble', 'Flight of the Bumblebee', 'くまんばちの飛行', 'A quick buzzing flight', 'Rimsky-Korsakov, 1900', 'notesf', 132,
    'A4:1 G#4:1 A4:1 B4:1 | C5:1 B4:1 A4:1 G#4:1 | A4:1 C5:1 E5:1 C5:1 | B4:1.5 G#4:0.5 A4:2 | E5:1 D5:1 C5:1 B4:1 | A4:1 B4:1 C5:1 D5:1 | E5:1 C5:1 A4:1 G#4:1 | A4:1.5 E4:0.5 A4:2', A, true),

  song('entertainer', 'The Entertainer', 'エンターテイナー', 'Joplin’s ragtime smile', 'Joplin, 1902', 'fourkeys', 114,
    'D5:1 E5:1 C5:1 A4:1 | B4:1 G4:1 D4:1 E4:1 | C4:1 D4:1 E4:1 C4:1 | D4:1.5 E4:0.5 C4:2 | D5:1 E5:1 C5:1 A4:1 | B4:1 G4:1 A4:1 B4:1 | C5:1 A4:1 G4:1 E4:1 | D4:1.5 C4:0.5 C4:2', C),
  song('maple', 'Maple Leaf Rag', 'メイプル・リーフ・ラグ', 'Joplin’s maple rag', 'Joplin, 1899', 'fourkeys', 112,
    'A4:1 C5:1 E5:1 C5:1 | A4:1 G4:1 E4:1 C4:1 | D4:1 E4:1 G4:1 A4:1 | C5:1.5 A4:0.5 G4:2 | E5:1 C5:1 A4:1 G4:1 | E4:1 G4:1 A4:1 C5:1 | D5:1 C5:1 A4:1 G4:1 | E4:1.5 D4:0.5 C4:2', C),
  song('hungar', 'Hungarian Dance', 'ハンガリー舞曲', 'Brahms’s dancing tune', 'Brahms, 1869', 'fourkeys', 122,
    'A4:1 A4:1 C5:1 A4:1 | E4:1 E4:1 G4:1 E4:1 | F4:1 A4:1 C5:1 A4:1 | E4:1.5 D4:0.5 C4:2 | A4:1 C5:1 E5:1 C5:1 | A4:1 E4:1 G4:1 A4:1 | F4:1 E4:1 D4:1 C4:1 | E4:1.5 D4:0.5 C4:2', C, true),

  song('moon', 'Moonlight Sonata', '月光', 'Beethoven’s quiet moonlight', 'Beethoven, 1801', 'concert', 66,
    'G#4:1 C#5:1 E5:1 C#5:1 | G#4:1 C#5:1 E5:1 C#5:1 | A4:1 C#5:1 E5:1 C#5:1 | G#4:1.5 E4:0.5 C#4:2 | F#4:1 A4:1 C#5:1 A4:1 | E4:1 G#4:1 B4:1 G#4:1 | A4:1 C#5:1 E5:1 C#5:1 | B4:1.5 G#4:0.5 C#4:2', 'C#:4 | C#:4 | F#m:4 | C#:4 | F#m:4 | E:4 | F#m:4 | C#:4'),
  song('fifth', 'Symphony No. 5', '運命', 'Beethoven’s four-note knock', 'Beethoven, 1808', 'concert', 108,
    'G4:1 G4:1 G4:1 D#4:1 | F4:1 F4:1 F4:1 D4:1 | D#4:1 D#4:1 D#4:1 C4:1 | D4:1.5 G3:0.5 G3:2 | G4:1 G4:1 G4:1 D#4:1 | F4:1 F4:1 F4:1 D4:1 | G4:1 A#4:1 C5:1 D5:1 | D#4:1.5 D4:0.5 C4:2', 'Cm:4 | G:4 | Cm:4 | G:4 | Cm:4 | G:4 | Cm:4 | Cm:4'),
  song('finale', 'Ode Finale', 'よろこびのフィナーレ', 'The concert’s joyful ending', 'Beethoven, 1824', 'concert', 116,
    'E4:1 E4:1 F4:1 G4:1 | G4:1 F4:1 E4:1 D4:1 | C4:1 C4:1 D4:1 E4:1 | E4:1.5 D4:0.5 D4:2 | G4:1 G4:1 A4:1 B4:1 | C5:1 B4:1 A4:1 G4:1 | F4:1 E4:1 D4:1 E4:1 | D4:1.5 C4:0.5 C4:2', C, true),
]
