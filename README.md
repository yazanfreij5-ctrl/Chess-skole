# chess.him

Open-source chess platform foundation. Original code and branding; not affiliated with Chess.com.

## Included
- Next.js + TypeScript web application
- Chess rules and legal-move validation via `chess.js`
- Local two-player board, move history, undo, restart and promotion
- PostgreSQL + Prisma schema for users, games, moves, friendships and ratings
- Socket.IO realtime server foundation for game rooms
- API health endpoint
- Docker Compose for PostgreSQL
- Vitest test setup and starter rules tests
- Environment template and GitHub Actions CI

## Important status
This is a substantial, runnable foundation, **not a finished Chess.com-equivalent service**. Production accounts, secure authentication, matchmaking, rating calculations, Stockfish analysis, puzzles, lessons, chat moderation, clubs, tournaments, payments, anti-cheat and production operations still require implementation and testing. Do not advertise it as feature-complete.

## Requirements
- Node.js 20+
- npm 10+
- Docker Desktop (for PostgreSQL)

## Start
```bash
cp .env.example .env
docker compose up -d db
npm install
npx prisma generate
npx prisma db push
npm run dev
```
Open http://localhost:3000.

In a second terminal, run the realtime server:
```bash
npm run realtime
```

## Test and build
```bash
npm test
npm run build
```

## Publish to GitHub
Create an empty public repository named `chess-him`, then from this folder:
```bash
git init
git add .
git commit -m "Initial chess.him platform foundation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/chess-him.git
git push -u origin main
```

## Project structure
- `src/app` — web pages and API routes
- `src/components` — chess UI
- `src/lib` — shared chess utilities
- `server` — Socket.IO realtime server
- `prisma` — database schema
- `tests` — unit tests

## Security before public production use
Configure real authentication, rate limiting, input validation, abuse reporting, moderation, secure cookies, backups, monitoring, secrets management and deployment protections. The sample realtime room server is a development foundation, not an anti-cheat or trusted game authority.

## License
MIT. See `LICENSE`.
