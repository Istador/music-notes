import type { Frequency } from './notes.ts'

export interface Instrument {
  name         : string
  manufacturer : string
  path         : string
  frequencies  : Frequency[]
  notes        : { min: number, max: number }
}

import OC15F from './instruments/OC-15-F.ts'

export const Instruments: { [id: string]: Instrument } = {
  'OC-15-F': OC15F,
}
export default Instruments
