# pile

track your gaming pile of shame.

a small react app to keep track of games you own or want to play, what you're
playing right now, and what you've finished. uses the [rawg.io](https://rawg.io/)
api for search.

## features

- search games via rawg
- add to your pile, remove later
- mark games as backlog / playing / finished
- rate finished games (1–5 stars)
- filter by status, sort by rating / name / added
- dark mode (persisted)
- everything saved to localStorage — no account, no backend

## setup

```bash
npm install
cp .env.example .env
# add your rawg api key to .env
npm run dev
```

get a free key at https://rawg.io/apidocs.

## stack

- react 18 + vite
- plain css
- rawg.io api

## todo

- import/export pile as json
- search filters (genre, year)
- nicer empty states
