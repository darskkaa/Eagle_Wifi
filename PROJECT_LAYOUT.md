# CloudBurst - Eduroam Signal Mapper Project Layout

## Project Overview
**CloudBurst** is a full-stack web application for mapping Wi-Fi signal quality on university campuses. It crowdsources Wi-Fi performance data from students and visualizes it as an interactive heatmap.

**Target Location:** Florida Gulf Coast University (FGCU) - Holmes Hall  
**Tech Stack:** React + TypeScript + Express + PostgreSQL + Leaflet.js

---

## Directory Structure

```
CloudBurst/
├── 📁 client/                          # React Frontend
│   ├── 📄 index.html                   # Main HTML entry point
│   └── 📁 src/
│       ├── 📄 App.tsx                  # Main React app component
│       ├── 📄 main.tsx                 # React entry point
│       ├── 📄 index.css                # Global styles
│       ├── 📁 components/              # Reusable UI components
│       │   ├── 📄 DataPointPopup.tsx   # Map popup for data points
│       │   ├── 📄 FilterPanel.tsx      # Time/metric filtering controls
│       │   ├── 📄 HeatmapView.tsx      # Main map component with heatmap
│       │   ├── 📄 LegendCard.tsx       # Signal quality legend
│       │   ├── 📄 RatingInput.tsx      # 5-star rating input
│       │   ├── 📄 SpeedTestCard.tsx    # Speed test functionality
│       │   ├── 📄 SubmissionForm.tsx   # Data submission form
│       │   └── 📁 ui/                  # Radix UI component library
│       │       ├── 📄 button.tsx
│       │       ├── 📄 card.tsx
│       │       ├── 📄 dialog.tsx
│       │       ├── 📄 sheet.tsx
│       │       └── ... (40+ UI components)
│       ├── 📁 hooks/                   # Custom React hooks
│       │   ├── 📄 use-mobile.tsx       # Mobile detection hook
│       │   └── 📄 use-toast.ts         # Toast notification hook
│       ├── 📁 lib/                     # Utilities and configuration
│       │   ├── 📄 queryClient.ts       # TanStack Query setup
│       │   └── 📄 utils.ts             # Utility functions
│       └── 📁 pages/                   # Route components
│           ├── 📄 Home.tsx             # Main page with map
│           └── 📄 not-found.tsx        # 404 page
│
├── 📁 server/                          # Express Backend
│   ├── 📄 index.ts                     # Main server entry point
│   ├── 📄 routes.ts                    # API route handlers
│   ├── 📄 storage.ts                   # Database operations (PostgreSQL)
│   ├── 📄 mockStorage.ts               # Mock storage for development
│   ├── 📄 db.ts                        # Database connection setup
│   └── 📄 vite.ts                      # Vite development server setup
│
├── 📁 shared/                          # Shared code between frontend/backend
│   └── 📄 schema.ts                    # Database schema and validation
│
├── 📁 migrations/                      # Database migrations
│   ├── 📄 0000_high_nick_fury.sql     # Initial schema migration
│   └── 📁 meta/
│       ├── 📄 _journal.json
│       └── 📄 0000_snapshot.json
│
├── 📁 attached_assets/                 # Project assets and screenshots
│   ├── 📄 Pasted--DialogContent-requires-a-DialogTitle...
│   ├── 📄 Pasted-That-sounds-like-an-excellent-well-structured-plan...
│   ├── 📄 Pasted-This-is-an-excellent-set-of-updates...
│   ├── 📄 screenshot-1759193086439.png
│   └── 📄 screenshot-1759193700656.png
│
├── 📄 package.json                     # Dependencies and scripts
├── 📄 package-lock.json               # Locked dependency versions
├── 📄 tsconfig.json                   # TypeScript configuration
├── 📄 vite.config.ts                  # Vite build configuration
├── 📄 tailwind.config.ts              # Tailwind CSS configuration
├── 📄 postcss.config.js               # PostCSS configuration
├── 📄 drizzle.config.ts               # Database ORM configuration
├── 📄 components.json                 # UI component configuration
└── 📄 design_guidelines.md            # Design system documentation
```

---

## Key Files Explained

### Frontend (React + TypeScript)
- **`client/src/App.tsx`** - Main app with routing and providers
- **`client/src/pages/Home.tsx`** - Main page with map and submission form
- **`client/src/components/HeatmapView.tsx`** - Interactive map with Leaflet.js
- **`client/src/components/SubmissionForm.tsx`** - Data submission with speed test
- **`client/src/components/FilterPanel.tsx`** - Time range and metric filtering

### Backend (Express + Node.js)
- **`server/index.ts`** - Express server setup and middleware
- **`server/routes.ts`** - API endpoints (`/api/submit`, `/api/data`)
- **`server/storage.ts`** - Database operations with Drizzle ORM
- **`server/mockStorage.ts`** - In-memory storage for development

### Database Schema
- **`shared/schema.ts`** - PostgreSQL schema with Zod validation
- **`migrations/`** - Database migration files

---

## Database Schema

```typescript
wifi_data table:
├── id (UUID, primary key)
├── timestamp (with timezone)
├── latitude (decimal, 10,7 precision)
├── longitude (decimal, 10,7 precision)
├── rating (1-5 stars)
├── downloadMbps (decimal)
├── uploadMbps (decimal)
└── pingMs (decimal)
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/submit` | Submit Wi-Fi data point |
| `GET` | `/api/data` | Get aggregated heatmap data |
| `POST` | `/api/speed-test` | Speed test endpoint |
| `GET` | `/api/ping` | Health check |

---

## Development Scripts

```bash
npm run dev      # Start development server (both frontend & backend)
npm run build    # Build for production
npm run start    # Start production server
npm run check    # TypeScript type checking
npm run db:push  # Apply database schema changes
```

---

## Dependencies

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **TanStack Query** - Server state management
- **Radix UI** - Accessible component primitives
- **Tailwind CSS** - Utility-first styling
- **Leaflet.js** - Interactive maps
- **Wouter** - Lightweight routing

### Backend
- **Express** - Web framework
- **Drizzle ORM** - Database ORM
- **Zod** - Schema validation
- **Neon** - PostgreSQL database
- **tsx** - TypeScript execution

---

## Key Features

1. **Interactive Heatmap** - Real-time Wi-Fi signal visualization
2. **Data Submission** - GPS location + speed test + rating
3. **Filtering** - Time range (24h, 7d, all) and metrics (speed/rating)
4. **Responsive Design** - Mobile-first with touch-friendly controls
5. **Real-time Updates** - Data refreshes after submission

---

## Design System

- **Color Palette** - Dark theme with signal quality gradients
- **Typography** - System font stack for performance
- **Components** - Radix UI primitives with custom styling
- **Layout** - Full-height map with collapsible sidebar
- **Accessibility** - WCAG AA compliant with keyboard navigation

---

## Current Status

✅ **Working Features:**
- Map visualization with Leaflet.js
- Data submission form with speed test
- Time-based filtering
- Responsive design
- Mock database for development

🔧 **Recent Fixes:**
- Fixed sheet overlapping issue
- Added proper form state management
- Improved error handling
- Added close button functionality

---

## Development Notes

- **Database:** Uses mock storage when `DATABASE_URL` not set
- **Port:** Runs on `localhost:5000` by default
- **Hot Reload:** Vite provides fast development experience
- **Type Safety:** Full TypeScript coverage across frontend/backend
- **Validation:** Zod schemas for API request/response validation
