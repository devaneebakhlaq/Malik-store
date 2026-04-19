# Malik Curated Watches - Full Stack Application

A premium luxury watch store with a React frontend and Express backend.

## Project Structure

```
watch/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── index.html
├── backend/                  # Express API backend
│   ├── src/
│   │   └── server.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── package.json              # Root package for workspace scripts
└── README.md
```

## Prerequisites

- Node.js v16 or higher
- npm or yarn

## Installation

### Install dependencies for both frontend and backend:

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

## Running the Application

### Option 1: Run both services together

From the root directory:

```bash
npm run dev
```

This will start both the frontend (port 3000) and backend (port 5000) concurrently.

### Option 2: Run services separately

#### Frontend (Development)

```bash
cd frontend
npm run dev
```

The frontend will be available at: `http://localhost:3000`

#### Backend (Development)

```bash
cd backend
npm run dev
```

The backend API will be available at: `http://localhost:5000`

## Available Scripts

### Root Level

```bash
npm install          # Install all dependencies
npm run dev         # Start both frontend and backend
npm run build       # Build both frontend and backend
npm run clean       # Clean all build outputs
```

### Frontend

```bash
cd frontend
npm run dev         # Start dev server on port 3000
npm run build       # Build for production
npm run preview     # Preview production build
npm run lint        # Type check with TypeScript
```

### Backend

```bash
cd backend
npm run start       # Start production server
npm run dev         # Start development server with hot reload
npm run build       # Build TypeScript to JavaScript
npm run lint        # Type check with TypeScript
```

## Environment Configuration

### Backend

Create a `.env` file in the backend directory (copy from `.env.example`):

```bash
cp backend/.env.example backend/.env
```

Then edit `backend/.env` with your configuration:

```
PORT=5000
NODE_ENV=development
GEMINI_API_KEY=your_api_key_here
```

### Frontend

Create a `.env.local` file in the frontend directory:

```
VITE_API_BASE_URL=http://localhost:5000/api
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## API Endpoints

The backend provides the following endpoints:

- `GET /` - API root endpoint
- `GET /api/health` - Health check
- `GET /api/products` - Get all products
- `POST /api/orders` - Create a new order

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons
- Framer Motion

### Backend
- Express.js
- TypeScript
- Node.js
- CORS enabled
- Dotenv for environment configuration

## Features

- Premium luxury watch store interface
- Dark and light theme support
- Responsive design
- Cart management
- Product filtering by brand
- Real-time product specifications modal
- Horizontal scrolling product showcase
- Modern glassmorphism UI

## Development Tips

1. **Frontend Hot Reload**: Changes to frontend code automatically refresh the browser
2. **Backend Auto Restart**: Backend restarts on file changes in development mode
3. **CORS Enabled**: Frontend and backend communicate via CORS
4. **API Proxy**: Frontend proxies API calls to backend on `/api` routes

## Building for Production

```bash
# Build frontend
cd frontend
npm run build

# Build backend
cd ../backend
npm run build
```

## Deployment

### Frontend
- Build output is in `frontend/dist`
- Can be deployed to Vercel, Netlify, GitHub Pages, etc.

### Backend
- Run `npm run build` to compile TypeScript
- Deploy the Node.js application to services like Heroku, AWS EC2, DigitalOcean, etc.
- Set production environment variables on the hosting platform

## Project Information

- **Name**: Malik Curated Watches
- **Description**: A luxury horological experience featuring curated timepieces
- **Location**: Dubai, United Arab Emirates

## Support

For issues or questions, please refer to the project documentation or contact support.
