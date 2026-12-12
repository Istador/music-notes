import type { Instrument } from '../instruments'

export const OC15F : Instrument = {
  name         : 'Ocarina Concerto F (OC-15-F)',
  manufacturer : 'Schwarz',
  path         : 'OC-15-F',
  frequencies  : [ '1/1', '1/2', '1/4', '1/8' ],
  notes        : { min: 0, max: 8 },
}

export default OC15F
