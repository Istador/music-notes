export const el = (tag: string, cl = '', extra: { text?: string, attributes?: { [id: string]: string } } = {}) => {
  const $el = document.createElement(tag)
  if (cl) { $el.setAttribute('class', cl) }
  if (extra.text !== undefined) {
    $el.appendChild(document.createTextNode(extra.text))
  }
  for (const key in extra.attributes || {}) {
    $el.setAttribute(key, extra.attributes![key]!)
  }
  return $el
}

export const isUpper   = (str: string): boolean  => str === str.toUpperCase()
