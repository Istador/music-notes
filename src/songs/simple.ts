import type { Song } from '../songs.ts'

export const Scale : Song = {
  title: 'Tonleiter (Scale)',
  rows: [
    [[
      ['C','1/4'], ['D','1/4'], ['E','1/4'], ['F','1/4'], ['G','1/4'], ['A','1/8'], ['H','1/8'],
      ['c','1/8'], ['d','1/8'], ['e','1/8'], ['f','1/8'], ['g','1/8'], ['a','1/8'], ['h','1/8'], ['a','1/8'], ['g','1/8'], ['f','1/8'], ['e','1/8'], ['d','1/8'], ['c','1/8'],
      ['H','1/8'], ['A','1/16'], ['G','1/16'], ['F','1/16'], ['E','1/32'], ['D','1/32'], ['C','1/64'],
    ]],
  ],
}

export const Lengths : Song = {
  title: 'Varying Note Lengths',
  rows: [
    [
      [ ['G','1/1','1/1'] ],
      [ ['G','3/4','3/4'], ['p','1/4'] ],
      [ ['G','1/2','1/2'], ['p','1/2'] ],
    ],
    [
      [
        ['G','3/8','3/8'],   ['p','1/8'],
        ['G','1/4','1/4'],   ['p','1/4'],
      ],
      [
        ['G','3/16','3/16'], ['p','5/16'],
        ['G', '1/8', '1/8'], ['p','3/8'],
      ],
    ],
    [
      [
        ['G','3/32','3/32'], ['p','5/32'],
        ['G','1/16','1/16'], ['p','3/16'],
        ['G','3/64','3/64'], ['p','13/64'],
        ['G','1/32','1/32'], ['p','7/32'],
      ],
    ],
  ],
}

export const AlleMeineEntchen : Song = {
  title: 'Alle meine Entchen',
  sources: [
    'https://de.wikipedia.org/wiki/Alle_meine_Entchen',
  ],
  rows: [
    [
      [ ['C','1/8','Al-'], ['D','1/8','le'], ['E','1/8','mei-'], ['F','1/8','ne'], ['G','1/4','Ent-'], ['G','1/4','chen'] ],
      [ ['A','1/8','schwim-'], ['A','1/8','men'], ['A','1/8','auf'], ['A','1/8','dem'], ['G','1/2','See,'] ],
      [ ['A','1/8','schwim-'], ['A','1/8','men'], ['A','1/8','auf'], ['A','1/8','dem'], ['G','1/2','See,'] ],
      [ ['F','1/8','Köpf-'], ['F','1/8','chen'], ['F','1/8','in'], ['F','1/8','das'], ['E','1/4','Was-'], ['E','1/4','ser,'] ],
      [ ['D','1/8','Schwänz-'], ['D','1/8','chen'], ['D','1/8','in'], ['D','1/8','die'], ['C','1/2','Höh.'] ],
    ],
  ],
}

export const HappyBirthday : Song = {
  title: 'Happy Birthday',
  sources: [
    'https://www.playbyfingering.com/song/happy-birthday-to-you',
    'https://musescore.com/user/173585/scores/166951',
  ],
  rows: [
    [
      [ ['G','1/8','Hap-'], ['G','1/8','py'], ['A','1/4','birth-'], ['G','1/4','day'] ],
      [ ['c','1/4','to'], ['B','1/2','you!'] ],
      [ ['G','1/8','Hap-'], ['G','1/8','py'], ['A','1/4','birth-'], ['G','1/4','day'] ],
      [ ['d','1/4','to'], ['c','1/2','you!'] ],
      [ ['G','1/8','Hap-'], ['G','1/8','py'], ['g','1/4','birth'], ['e','1/4','day'] ],
      [ ['c','1/4','dear'], ['B','1/4','fri-'], ['A','1/4','end'] ],
      [ ['f','1/8','Hap-'], ['f','1/8','py'], ['e','1/4','birth'], ['c','1/4','day'] ],
      [ ['d','1/4','to'], ['c','1/2','you!'] ],
    ],
  ],
}

export const Simple = {
  AlleMeineEntchen,
  HappyBirthday,
}
export default Simple
