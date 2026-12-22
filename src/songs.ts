import type { Note, Duration } from './notes.ts'

type SongCol  = [Note | 'p', Duration, string?]
type SongCols = SongCol[]
type SongRow  = SongCols[]
type SongRows = SongRow[]
export interface Song {
  title    : string
  sources? : string[]
  rows     : SongRows
}

import Intermediate from './songs/intermediate.ts'
import Simple       from './songs/simple.ts'
import XMas         from './songs/xmas.ts'
import Zelda        from './songs/zelda.ts'

export const Songs = {
  ...Intermediate,
  ...Simple,
  ...XMas,
  ...Zelda,
}

export default Songs
