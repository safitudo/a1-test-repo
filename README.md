# a1-test-app

A small Express REST API for testing A1 Engineer agent teams.

## Setup

```bash
npm install
npm start
```

## API

- `GET /api/items` — list all items
- `GET /api/items/:id` — get item by id
- `POST /api/items` — create item
- `DELETE /api/items/:id` — delete item

## Known Issues

- No input validation on POST /api/items
- No tests yet
- Missing error handling in several routes
- No pagination on list endpoint
