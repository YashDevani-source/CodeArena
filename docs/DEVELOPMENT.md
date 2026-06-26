# Development Guide

## Prerequisites
- Node.js 18+
- pnpm 8+
- MongoDB

## Getting Started

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Ports
| Service | URL |
|---------|-----|
| API | http://localhost:5000 |
| UI  | http://localhost:5173 |

## Package Scripts
| Command | Description |
|---------|-------------|
| `pnpm dev` | Start API + UI simultaneously |
| `pnpm build` | Build both packages |
| `pnpm lint` | Type-check both packages |