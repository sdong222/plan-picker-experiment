// Reads hypothesis.md at build time so the panel cannot drift from the
// written plan. Splits on "## " headings and turns each section into
// paragraphs and bullet lists. Deliberately small: it only handles what
// hypothesis.md uses.
import source from './hypothesis.md?raw'

function toBlocks(body) {
  const blocks = []
  for (const chunk of body.trim().split(/\n\s*\n/)) {
    const lines = chunk.split('\n')
    if (lines[0].startsWith('- ')) {
      const items = []
      for (const line of lines) {
        if (line.startsWith('- ')) items.push(line.slice(2).trim())
        else items[items.length - 1] += ' ' + line.trim()
      }
      blocks.push({ type: 'list', items })
    } else {
      blocks.push({ type: 'paragraph', text: lines.map((l) => l.trim()).join(' ') })
    }
  }
  return blocks
}

const sections = Object.fromEntries(
  source
    .split(/^## /m)
    .slice(1)
    .map((part) => {
      const [heading, ...rest] = part.split('\n')
      return [heading.trim(), toBlocks(rest.join('\n'))]
    }),
)

export const title = source.match(/^# (.+)$/m)[1]
export const getSection = (heading) => sections[heading] ?? []
