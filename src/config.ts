export interface Config {
  text   : 'note' | 'id'
  sub    : 'note' | 'id'
  lyrics : boolean
  mod    : number
  min    : number
  max    : number
}

export const defaultSettings: Config = {
  text   : 'note',
  sub    : 'id',
  lyrics : false,
  mod    : 0,
  min    : 0,
  max    : 8,
}

export const isType = (type: string) => type === 'note' || type === 'id'

export const getSettings = (config: Partial<Config>) => Object.assign({}, defaultSettings, config)
