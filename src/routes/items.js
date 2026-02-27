import { Router } from 'express'

const router = Router()

// In-memory store
let items = [
  { id: 1, name: 'Widget', price: 9.99 },
  { id: 2, name: 'Gadget', price: 24.99 },
  { id: 3, name: 'Doohickey', price: 4.99 },
]
let nextId = 4

// GET /api/items
router.get('/', (req, res) => {
  res.json(items)
})

// GET /api/items/:id
router.get('/:id', (req, res) => {
  const item = items.find(i => i.id === Number(req.params.id))
  if (!item) return res.status(404).json({ error: 'not found' })
  res.json(item)
})

// POST /api/items
router.post('/', (req, res) => {
  const { name } = req.body
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name must be a non-empty string' })
  }
  const item = { id: nextId++, ...req.body, name: name.trim() }
  items.push(item)
  res.status(201).json(item)
})

// DELETE /api/items/:id
router.delete('/:id', (req, res) => {
  const idx = items.findIndex(i => i.id === Number(req.params.id))
  if (idx === -1) return res.status(404).json({ error: 'not found' })
  items.splice(idx, 1)
  res.status(204).end()
})

// PUT /api/items/:id — BUG: doesn't check if item exists before replacing
router.put('/:id', (req, res) => {
  const id = Number(req.params.id)
  const idx = items.findIndex(i => i.id === id)
  items[idx] = { id, ...req.body }
  res.json(items[idx])
})

export default router
