# Environment Variables Guide

## Required Variables

### Server Configuration
- `PORT` - Port untuk menjalankan server (default: 3000)
- `NODE_ENV` - Environment (development, production)
- `LOG_LEVEL` - Level logging (debug, info, warn, error)

## Development Setup

1. Buat file `.env` di root project:
```bash
cp .env.example .env
```

2. Edit `.env` sesuai kebutuhan:
```env
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

## Production Setup

Untuk production, pastikan:
- `NODE_ENV=production`
- `PORT` sesuai dengan infrastruktur
- `LOG_LEVEL=warn` atau `error`
