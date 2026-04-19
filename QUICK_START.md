# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
# From the project root
npm install
```

This will install dependencies for the root, frontend, and backend.

### 2. Set Up Environment Variables

#### Backend (.env)
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your settings
```

#### Frontend (.env.local)
```bash
cp frontend/.env.example frontend/.env.local
# Edit frontend/.env.local if needed
```

### 3. Start Development

```bash
# From project root - runs both frontend and backend
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Frontend
cd frontend && npm run dev

# Terminal 2 - Backend
cd backend && npm run dev
```

### 4. Open in Browser

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📁 What's Where

```
watch/
├── frontend/           ← React app (port 3000)
│   ├── src/
│   │   ├── App.tsx    ← Main app component
│   │   ├── types.ts   ← Product data & types
│   │   └── index.css  ← Tailwind styles
│   └── vite.config.ts
│
├── backend/            ← Express API (port 5000)
│   ├── src/
│   │   └── server.ts  ← Express server
│   └── package.json
│
└── README.md           ← Full documentation
```

## 🛠️ Common Commands

```bash
# Development
npm run dev              # Run both frontend & backend

# Building
npm run build            # Build frontend & backend
cd frontend && npm run build    # Build only frontend

# Cleanup
npm run clean            # Clean all builds
npm run lint             # Check TypeScript errors
```

## 🔌 API Communication

The frontend is configured to proxy API requests to the backend:

- Frontend development server: `http://localhost:3000`
- Backend API server: `http://localhost:5000`
- API calls from frontend go through proxy to `http://localhost:5000/api`

## 🎨 Features to Explore

1. **Dark/Light Theme** - Toggle in the top right corner
2. **Shopping Cart** - Add watches and manage quantities
3. **Product Filtering** - Filter by brand
4. **Responsive Design** - Works on mobile, tablet, and desktop
5. **Modern UI** - Glassmorphism design with smooth animations

## 📝 Next Steps

1. Connect backend to a database (MongoDB, PostgreSQL, etc.)
2. Implement user authentication
3. Add payment processing (Stripe, PayPal, etc.)
4. Deploy frontend to Vercel/Netlify
5. Deploy backend to Heroku/Railway/DigitalOcean
6. Add CI/CD pipeline with GitHub Actions

## 🆘 Troubleshooting

**Port already in use?**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

**Dependencies not installing?**
```bash
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
```

**Module not found errors?**
```bash
npm install
npm run lint  # Check for type errors
```

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev/guide)

Happy coding! 🎉
