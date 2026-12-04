;(function () {
  const el = (tag, cl = '', extra = {}) => {
    const $el = document.createElement(tag);
    if (cl) { $el.setAttribute('class', cl) }
    if (extra.text) {
      $el.appendChild(document.createTextNode(extra.text))
    }
    for (const key in extra.attributes || {}) {
      $el.setAttribute(key, extra.attributes[key])
    }
    return $el
  }

  const defaultSettings = {
    text: 'note',
    sub: 'id',
    mod: 0,
    min: 0,
    max: 8,
  }
  const getSettings = (config) => Object.assign({}, defaultSettings, config)

  // - 1/1: 1500 ms (note) + 200ms (fade in/out) = 1700 ms
  // - 1/2:  750 ms (note) + 200ms (fade in/out) =  950 ms
  // - 1/4:  380 ms (note) + 200ms (fade in/out) =  580 ms
  // - 1/8:  200 ms (note) + 200ms (fade in/out) =  400 ms

  const instruments = {
    'OC-15-F': { path: 'OC-15-F', times: [ '1/1', '1/2', '1/4', '1/8' ], notes: { min: 0, max: 8 }  }
  }

  const loadInstrument = (instrument) => {
    const out = {}
    defaultSettings.min = instrument.notes.min
    defaultSettings.max = instrument.notes.max
    for (const time of instrument.times) {
      const timeStr = time.replace('/', '-')
      const noteMap = {}
      for (let note = instrument.notes.min; note <= instrument.notes.max; note++) {
        const noteStr = note.toString().padStart(2, '0')
        noteMap[note] = new Audio(`audio/${instrument.path}/${timeStr}-${noteStr}.mp3`)
      }
      out[time] = noteMap
    }
    return out
  }

  const audio = loadInstrument(instruments['OC-15-F'])

  const noteIds = {
    'C': 0,
    'D': 1,
    'E': 2,
    'F': 3,
    'G': 4,
    'A': 5,
    'B': 6, 'H': 6,
    'c': 7,
    'd': 8,
    'e': 9,
    'f': 10,
    'g': 11,
    'a': 12,
    'b': 13, 'h': 13,
  }

  const isNote    = (note) => note.match(/^[a-h]#?$/i) !== null
  const isUpper   = (str)  => str === str.toUpperCase()
  const noteClass = (note) => note.toUpperCase()[0] + (isUpper(note) ? '2' : '3')
  const noteId    = (note) => noteIds[note.charAt(0)]
  const isType    = (type) => type === 'note' || type === 'id'

  const createHtml = (rows, config = {}) => {
    const settings = getSettings(config)
    const nameByType = (note, type) => (type === 'note' ? note : (type === 'id' ? '' + (noteId(note) + settings.mod) : ''))

    const $music = el('div', 'music')
    for (const row of rows) {
      const $row = el('div', 'row')
      for (const col of row) {
        const $col = el('div', 'col')
        for (const [ note, time ] of col) {
          const $b = el('b')
          if (isNote(note)) {
            $b.classList.add(noteClass(note))
            $b.classList.add('t-' + time.replace('/', '-'))
            if (isType(settings.text)) {
              const $text = document.createTextNode(nameByType(note, settings.text))
              $b.appendChild($text)
            }
            if (isType(settings.sub)) {
              $sub = el('sub', null, { text: nameByType(note, settings.sub) })
              const nid = noteId(note) + settings.mod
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

  const add = (rows, config = {}) => {
    const $music = createHtml(rows, config)
    window.document.body.appendChild($music)
    const notes = [ ... $music.querySelectorAll('b') ]

    const $btn = el('button', null, { text: 'Play', attributes: { type: 'button' } })
    $btn.onclick = () => {
      $btn.disabled = true
      play(rows, config, () => { $btn.disabled = false }, notes)
    }
    window.document.body.appendChild($btn)
  }

  const play = (rows, config = {}, then = null, notes = null) => {
    const settings = getSettings(config)
    const list = []
    for (const row of rows) {
      for (const col of row) {
        for (const [ note, time ] of col) {
          if (isNote(note)) {
            const id = noteId(note) + settings.mod
            const new_time = (
              time === '1/1' ? '1/1' :
              time === '1/2' ? '1/2' :
              time === '2/2' ? '1/1' :
              time === '1/4' ? '1/4' :
              time === '2/4' ? '1/2' :
              time === '3/4' ? '1/1' :
              time === '4/4' ? '1/1' :
              time === '1/8' ? '1/8' :
              time === '2/8' ? '1/4' :
              time === '3/8' ? '1/4' :
              time === '4/8' ? '1/2' :
              time === '5/8' ? '1/2' :
              time === '6/8' ? '1/1' :
              time === '7/8' ? '1/1' :
              time === '8/8' ? '1/1' :
              '1/8'
            ) // TODO: not hardcode, but derive from instrument
            list.push([ id, new_time ])
          } else {
            list.push([ 'pause', time ])
          }
        }
      }
    }
    let pl = null
    pl = (x) => {
      if (x < list.length) {
        const next = () => {
          if (notes && notes[x]) { notes[x].classList.remove('highlight') }
          pl(x + 1)
        }

        if (notes && notes[x]) { notes[x].classList.add('highlight') }

        const [ id, time ] = list[x]
        if (id === 'pause' || !audio[time][id]) {
          window.setTimeout(
            next,
            200 + 1500 * time.split('/').map(x => x * 1).reduce((x,y) => x/y)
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

  window.Notes = { add }
})()
