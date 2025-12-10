# Hono TypeScript API

Project TypeScript Hono dengan best practices, mencakup struktur folder yang terorganisir, middleware, routing, error handling, environment variables, dan logging.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm atau yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

## 📁 Project Structure

```
src/
├── config/              # Konfigurasi aplikasi
├── routes/              # Route handlers
├── middleware/          # Custom middleware
├── services/            # Business logic
├── types/               # TypeScript types
├── utils/               # Utility functions
├── constants/           # Konstanta aplikasi
└── index.ts             # Entry point
```

## 🛠️ Available Scripts

- `npm run dev` - Jalankan server dalam mode development dengan hot reload
- `npm run build` - Build TypeScript ke JavaScript
- `npm run start` - Jalankan production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code dengan Prettier
- `npm run type-check` - Check TypeScript types
- `npm run test` - Run tests dengan Vitest
- `npm run test:coverage` - Run tests dengan coverage report

## 📦 Dependencies

### Production
- **hono** - Modern web framework
- **dotenv** - Environment variables
- **zod** - Schema validation

### Development
- **TypeScript** - Type safety
- **tsx** - TypeScript executor
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Vitest** - Unit testing

## 🔧 Configuration

### Environment Variables

Buat file `.env` berdasarkan `.env.example`:

```bash
PORT=3000
NODE_ENV=development
LOG_LEVEL=info
```

## 📋 Best Practices yang Diterapkan

✅ **Type Safety** - Strict TypeScript configuration
✅ **Middleware Pattern** - Terstruktur dan reusable
✅ **Error Handling** - Centralized error handling
✅ **Validation** - Schema validation dengan Zod
✅ **Logging** - Structured logging
✅ **Environment Management** - Dotenv configuration
✅ **Code Quality** - ESLint dan Prettier
✅ **Testing** - Vitest setup
✅ **Path Aliases** - Clean import paths dengan `@/`

## 📚 Referensi

- [Hono Documentation](https://hono.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zod Documentation](https://zod.dev)

## 📝 License

MIT
