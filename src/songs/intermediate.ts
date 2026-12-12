import type { Song } from '../songs.ts'

export const OdeAnDieFreude : Song = {
  title: 'Ode an die Freude (Ode to Joy)',
  sources: [
    'https://www.deutschland-lese.de/streifzuege/lieder/hymnen/an-die-freude/'
  ],
  rows: [
    [
      [ ['A','1/4','Freu-'], ['A','1/4','de,'], ['B','1/4','schö-'], ['c','1/4','ner' ] ],
      [ ['c','1/4','Göt-' ], ['B','1/4','ter'], ['A','1/4','fun-' ], ['G','1/4','ken,'] ],
      [ ['F','1/4','Toch-'], ['F','1/4','ter'], ['G','1/4','aus'  ], ['A','1/4','E-'  ] ],
      [ ['A','1/4','ly-'  ], ['G','1/8','si-'], ['G','1/2','um,'  ], ['p','1/8']        ],
    ],
    [
      [ ['A','1/4','wir'  ], ['A','1/4','be-' ], ['B','1/4','tre-' ], ['c','1/4','ten' ] ],
      [ ['c','1/4','feu-' ], ['B','1/4','er-' ], ['A','1/4','trun-'], ['G','1/4','ken,'] ],
      [ ['F','1/4','himm-'], ['F','1/4','li-' ], ['G','1/4','sche,'], ['A','1/4','dein'] ],
      [ ['G','1/4','Hei-' ], ['F','1/8','lig-'], ['F','1/2','tum!' ], ['p','1/8']        ],
    ],
    [
      [ ['G','1/4','Dei-'  ], ['G','1/4','ne' ],              ['A','1/4','Zau-'  ], ['F','1/4','ber' ] ],
      [ ['G','1/4','bin-'  ], ['A','1/8','den'], ['B','1/8'], ['A','1/4','wie-'  ], ['F','1/4','der,'] ],
      [ ['G','1/4','was'   ], ['A','1/8','die'], ['B','1/8'], ['A','1/4','Mo-'   ], ['G','1/4','de'  ] ],
      [ ['F','1/4','streng'], ['G','1/4','ge-'],              ['C','1/4','teilt;'], ['p','1/4'       ] ],
    ],
    [
      [ ['A','1/4','al-' ], ['A','1/4','le'  ], ['B','1/4','Men-'  ], ['c','1/4','schen'] ],
      [ ['c','1/4','wer-'], ['B','1/4','den' ], ['A','1/4','Brü-'  ], ['G','1/4','der,' ] ],
      [ ['F','1/4','wo'  ], ['F','1/4','dein'], ['G','1/4','sanf-' ], ['A','1/4','ter'  ] ],
      [ ['G','1/4','Flü-'], ['F','1/8','gel' ], ['F','1/2','weilt.'], ['p','1/8']         ],
    ],
  ],
}

export const Intermediate = {
  OdeAnDieFreude,
}
export default Intermediate
