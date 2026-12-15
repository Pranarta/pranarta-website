// Orbites. Columns run from bottom to top. A move always carries one ring.
const CAPACITY = 4
const same = column => column.every(color => color === column[0])

export function move(board, from, to) {
  if (!Number.isInteger(from) || !Number.isInteger(to) || from === to) return null
  const source = board[from], target = board[to]
  if (!source?.length || !target || target.length >= CAPACITY) return null
  if (target.length && source.at(-1) !== target.at(-1)) return null
  const copy = board.map(column => column.slice())
  copy[to].push(copy[from].pop())
  return copy
}

export function won(board) {
  return board.some(column => column.length) &&
    board.every(column => !column.length || column.length === CAPACITY && same(column))
}

// Each ring fits in three bits, with zero reserved for an empty column.
// The top occupies the low bits so popping and pushing are inexpensive.
const FULL = 1 << (3 * (CAPACITY - 1))
const bottom = new Uint8Array(1 << (3 * CAPACITY))
const keep = new Int8Array(bottom.length)
function indexColumns(stack, height) {
  if (height === CAPACITY) return
  for (let color = 1; color <= 6; color++) {
    const next = (stack << 3) | color
    bottom[next] = bottom[stack] || color
    keep[next] = keep[stack]
    if (color === bottom[next]) keep[next] += keep[stack] === height ? 1 : -1
    indexColumns(next, height + 1)
  }
}
indexColumns(0, 0)
const encode = column => column.reduce((s, c) => (s << 3) | (c + 1), 0)

function key(stacks) {
  // Permuting whole columns does not change the remaining puzzle.
  return String.fromCharCode(...stacks.slice().sort((a, b) => a - b))
}

export function solve(board) {
  if (won(board)) return []
  const colors = board.length - 2
  if (colors < 1 || colors > 6) return null
  const counts = new Uint8Array(colors)
  for (const column of board) {
    if (column.length > CAPACITY) return null
    for (const c of column) {
      if (!Number.isInteger(c) || c < 0 || c >= colors || ++counts[c] > CAPACITY) return null
    }
  }
  if (counts.some(n => n !== CAPACITY)) return null

  // Every ring moves at least once except an unbroken bottom run in its
  // final column. Rings of the same color above a different color there
  // must leave and return. A color can have only one final column.
  const best = new Uint8Array(colors + 1)
  function remaining(stacks) {
    best.fill(0)
    for (const s of stacks) {
      if (keep[s] > best[bottom[s]]) best[bottom[s]] = keep[s]
    }
    let total = colors * CAPACITY
    for (let c = 1; c <= colors; c++) total -= best[c]
    return total
  }

  // A* with integer cost buckets. Keep the actual order for reconstructing
  // the solution, using the canonical order only to detect visited states.
  const queue = [], seen = new Map()
  let cost = 0
  function add(stacks, parent, from, to) {
    const depth = parent ? parent.depth + 1 : 0
    const id = key(stacks)
    if (seen.get(id) <= depth) return
    seen.set(id, depth)
    const left = remaining(stacks)
    const priority = depth + left
    const bucket = queue[priority] ??= []
    bucket.push({stacks, parent, from, to, depth, id, left})
    cost = Math.min(cost, priority)
  }
  add(board.map(encode), null)
  while (cost < queue.length) {
    if (!queue[cost]?.length) { cost++; continue }
    const node = queue[cost].pop()
    if (seen.get(node.id) !== node.depth) continue
    if (!node.left) {
      const path = []
      for (let n = node; n.parent; n = n.parent) path.push([n.from, n.to])
      return path.reverse()
    }
    const {stacks} = node
    for (let from = 0; from < stacks.length; from++) {
      const a = stacks[from], top = a & 7
      if (!a || stacks.indexOf(a) !== from) continue
      for (let to = 0; to < stacks.length; to++) {
        const b = stacks[to]
        if (from === to || b >= FULL || (b && (b & 7) !== top)) continue
        // Equal source and destination columns still allow a move between
        // the first and second copies. Other copies give the same board.
        if (stacks.indexOf(b, a === b ? from + 1 : 0) !== to) continue
        if ((a >> 3) === b) continue // only swaps two whole columns
        const next = stacks.slice()
        next[from] = a >> 3
        next[to] = (b << 3) | top
        add(next, node, from, to)
      }
    }
  }
  return null
}

export function puzzle(colors, seed) {
  if (!Number.isInteger(colors) || colors < 3 || colors > 6) throw new RangeError('colors: 3–6')
  let state = seed >>> 0
  function random() {
    state = (state + 0x6d2b79f5) >>> 0
    let n = Math.imul(state ^ state >>> 15, 1 | state)
    n ^= n + Math.imul(n ^ n >>> 7, 61 | n)
    return ((n ^ n >>> 14) >>> 0) / 4294967296
  }
  const rings = Array.from({length: colors * CAPACITY}, (_, i) => i % colors)
  for (let attempt = 0; attempt < 32; attempt++) {
    for (let i = rings.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1))
      const saved = rings[i]
      rings[i] = rings[j]
      rings[j] = saved
    }
    const board = Array.from({length: colors}, (_, i) => rings.slice(i * CAPACITY, (i + 1) * CAPACITY))
    if (board.some(same)) continue
    board.push([], [])
    if (solve(board)) return board
  }
  // Bounded retry even for a run of bad shuffles. These cyclic layouts
  // have a verified solution for all four sizes.
  const cyclic = Array.from({length: colors}, (_, i) =>
    Array.from({length: CAPACITY}, (_, j) => (i + j) % colors))
  return [...cyclic, [], []]
}
