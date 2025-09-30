# Eduroam Signal Heatmap Mapper

A crowdsourced Wi-Fi signal quality mapping application for FGCU's Holmes Hall campus.

## Project Overview

This full-stack JavaScript application allows students, faculty, and staff to submit Wi-Fi signal quality data (speed tests + ratings) and visualize coverage through an interactive heatmap. The MVP focuses on Holmes Hall with plans to expand campus-wide.

## Technology Stack

### Frontend
- React + TypeScript + Vite
- Leaflet.js for interactive mapping (loaded via CDN)
- Leaflet.heat for heatmap visualization  
- TanStack Query for data fetching
- Shadcn UI + Tailwind CSS for styling
- Real network-based speed testing (download/upload/ping)

### Backend
- Express.js API server
- Drizzle ORM for database operations
- Supabase PostgreSQL database
- Zod for validation

## Database Schema

**wifi_data table:**
- id: UUID primary key
- timestamp: timestamptz (for time-based filtering)
- latitude/longitude: numeric(10,7) (clustered to 5 decimals for aggregation)
- rating: smallint (1-5 stars)
- download_mbps: numeric(10,3)
- upload_mbps: numeric(10,3)  
- ping_ms: numeric(5,2)

Indices on timestamp and lat/lng for optimized queries.

## API Endpoints

- `POST /api/submit` - Submit new Wi-Fi data point
- `GET /api/data?timeFilter=<24h|7d|all>` - Get aggregated heatmap data
- `POST /api/speed-test` - Upload speed test endpoint
- `GET /api/ping` - Latency measurement endpoint

## Features Implemented

✅ Interactive Leaflet map centered on Holmes Hall (26.4619, -81.7724)
✅ Real-time speed testing (download/upload/ping measurement)
✅ GPS-based location capture with browser geolocation API
✅ User rating input (1-5 stars)
✅ Data aggregation by location (5 decimal precision clustering)
✅ Heatmap visualization with signal quality gradient
✅ Time-based filtering (Last 24h, 7 days, All time)
✅ Metric toggle (Download Speed vs Rating)
✅ Responsive mobile + desktop layout
✅ Loading states and error handling

## Environment Variables

- `DATABASE_URL` - Supabase PostgreSQL connection string (transaction pooler)
- `SESSION_SECRET` - Express session secret

## Development Setup

1. Install dependencies: `npm install`
2. Set up Supabase project and add DATABASE_URL
3. Run migrations: `npm run db:push`
4. Start dev server: `npm run dev`

## Deployment Notes

- Frontend uses CDN for Leaflet/Leaflet.heat for better compatibility
- Map tiles from OpenStreetMap
- Database aggregation rounds coordinates to ~1 meter precision
- Speed test uses CDN files (jsdelivr) for download measurement
- Upload test sends 1MB payload to backend endpoint

## Next Steps

- Add data point markers with popups showing aggregated statistics
- Implement clustering for dense data points
- Expand to additional FGCU buildings
- Add floor-level filtering for multi-story buildings
- Export functionality for network administrators
- Historical trend analytics with Chart.js
