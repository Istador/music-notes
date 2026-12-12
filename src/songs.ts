import type { Note, Frequency } from './notes.ts'

type SongCol  = [Note | 'p', Frequency, string?]
type SongCols = SongCol[]
type SongRow  = SongCols[]
type SongRows = SongRow[]
export interface Song {
  title    : string
  sources? : string[]
  rows     : SongRows
}

import Simple       from './songs/simple.ts'
import Intermediate from './songs/intermediate.ts'
import Zelda        from './songs/zelda.ts'

export const Songs = {
  ...Simple,
  ...Intermediate,
  ...Zelda,
}

export default Songs
