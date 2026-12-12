import { el } from './utils.ts'

import type { Song } from './songs.ts'

import type { Note, NoteID, Frequency } from './notes.ts'
import { isNote, noteId, noteClass, nextFrequency } from './notes.ts'

import type { Instrument } from './instruments.ts'
import { Instruments } from './instruments.ts'

import type { Config } from './config.ts'
import { defaultSettings, getSettings, isType } from './config.ts'

const loadInstrument = (i: Instrument) => {
  const out: { [id in Frequency]?: { [id: NoteID]: HTMLAudioElement } } = {}
  defaultSettings.min = i.notes.min
  defaultSettings.max = i.notes.max
  // TODO: changing the defaultSettings here is unclean
  for (const freq of i.frequencies) {
    const timeStr = freq.replace('/', '-')
    const noteMap: { [id: NoteID]: HTMLAudioElement } = {}
    for (let note = i.notes.min; note <= i.notes.max; note++) {
      const noteStr = note.toString().padStart(2, '0')
      noteMap[note] = new Audio(`audio/${i.path}/${timeStr}-${noteStr}.mp3`)
    }
    out[freq] = noteMap
  }
  return out
}

const audio = loadInstrument(Instruments['OC-15-F']!)

const createHtml = (song: Song, config: Partial<Config> = {}) => {
  const settings = getSettings(config)
  const nameByType = (note: string, type: string): string => {
    if (type === 'note') { return note }
    if (type === 'id' && noteId(note) !== undefined) { return '' + (noteId(note)! + settings.mod) }
    return ''
  }

  const $music = el('div', 'music')
  for (const row of song.rows) {
    const $row = el('div', 'row')
    for (const cols of row) {
      const $col = el('div', 'col')
      for (const [ note, time, lyrics] of cols) {
        const $b = el('b')
        if (isNote(note)) {
          $b.classList.add(noteClass(note))
          $b.classList.add('t-' + time.replace('/', '-'))
          if (isType(settings.text)) {
            const $text = document.createTextNode(nameByType(note, settings.text))
            $b.appendChild($text)
          }
          if (settings.lyrics) {
            const $sub = el('sub', undefined, { text: lyrics || '' })
            $b.appendChild($sub)
          }
          if (isType(settings.sub)) {
            const $sub = el('sub', undefined, { text: nameByType(note, settings.sub) })
            const nid = noteId(note)! + settings.mod
            if (nid < settings.min || settings.max < nid) {
              $sub.classList.add('red')
            }
            $b.appendChild($sub)
          }
        } else {
          $b.classList.add('p-' + time.replace('/', '-'))
        }
        $col.appendChild($b)
      }
      $row.appendChild($col)
    }
    $music.appendChild($row)
  }
  return $music
}

const play = (song: Song, config: Partial<Config> = {}, then: () => void = () => {}, notes: HTMLElement[]|null = null) => {
  const settings = getSettings(config)
  const list : Array<[NoteID | 'pause', Frequency]> = []
  for (const row of song.rows) {
    for (const col of row) {
      for (const [ note, time ] of col) {
        if (isNote(note)) {
          const id = noteId(note)! + settings.mod
          list.push([ id, nextFrequency(time) ])
        } else {
          list.push([ 'pause', time ])
        }
      }
    }
  }
  let pl: (x: number) => void = (x) => {}
  pl = (x: number) => {
    if (x < list.length) {
      const next = () => {
        if (notes && notes[x]) { notes[x].classList.remove('highlight') }
        pl(x + 1)
      }

      if (notes && notes[x]) { notes[x].classList.add('highlight') }

      const [ id, time ] = list[x]!
      if (id === 'pause' || !audio[time] || !audio[time][id]) {
        // - 1/1: 1500 ms (note) + 200ms (fade in/out) = 1700 ms
        // - 1/2:  750 ms (note) + 200ms (fade in/out) =  950 ms
        // - 1/4:  380 ms (note) + 200ms (fade in/out) =  580 ms
        // - 1/8:  200 ms (note) + 200ms (fade in/out) =  400 ms
        window.setTimeout(
          next,
          200 + 1500 * time.split('/').map((x: string) => +x * 1).reduce((x: number, y: number) => x / y)
        )
      } else {
        const note = audio[time][id]
        note.onended = next
        note.play()
      }
    } else {
      if (then) { then() }
    }
  }
  pl(0)
}

const add = (song: Song, config: Partial<Config> = {}, $to: HTMLElement | string | undefined = undefined) => {
  const $addTo = ($to ? (typeof $to == 'string' ? window.document.querySelector($to) : $to) : window.document.body)
  if (!$addTo) { throw Error('target of $to not found') }

  const $cont = el('div')

  const $head = el('h4', undefined, { text: song.title })
  if (config.mod) {
    $head.appendChild(el('sub', undefined, { text: '(Transpose: ' + config.mod + ')' }))
  }
  if (song.sources && song.sources.length) {
    let i = 1
    for (const href of song.sources) {
      const $sup = el('sup')
      const $a   = el('a', undefined, { text: '[' + (i++) + ']', attributes: { href, target: '_blank'  } })
      $sup.appendChild($a)
      $head.appendChild($sup)
    }
  }

  const $notes = el('div', 'notes')

  const $music = createHtml(song, config)
  $notes.appendChild($music)
  const $bs = [ ... $music.querySelectorAll('b') ]

  const $btn = <HTMLInputElement> el('button', undefined, { text: 'Play', attributes: { type: 'button' } })
  $btn.onclick = () => {
    $btn.disabled = true
    play(song, config, () => { $btn.disabled = false }, $bs)
  }
  $head.appendChild($btn)

  $cont
    .appendChild($head)
    .appendChild($notes)
    .appendChild(el('hr'))
  $addTo.appendChild($cont)
}

export const Notes = { add }
export default Notes
