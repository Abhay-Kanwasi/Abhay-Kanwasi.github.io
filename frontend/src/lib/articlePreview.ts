const PREVIEW_LENGTH = 160
const WORDS_PER_MINUTE = 200

function parse(html: string): Document {
  // Add a space after block tags so neighbouring blocks don't run together as one word
  const spaced = html.replace(/<\/(p|h[1-6]|li|div|blockquote)>|<br\s*\/?>/gi, '$& ')
  return new DOMParser().parseFromString(spaced, 'text/html')
}

export function getPreview(html: string): string {
  const doc = parse(html)
  doc.querySelectorAll('h1, h2, h3, h4, h5, h6, figure, pre').forEach((el) => el.remove())
  const text = (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
  if (text.length <= PREVIEW_LENGTH) return text
  const cut = text.slice(0, PREVIEW_LENGTH + 1)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[.,:;!?]+$/, '')}…`
}

export function getReadingTime(html: string): number | null {
  const words = (parse(html).body.textContent ?? '').split(/\s+/).filter(Boolean).length
  return words ? Math.max(1, Math.round(words / WORDS_PER_MINUTE)) : null
}
