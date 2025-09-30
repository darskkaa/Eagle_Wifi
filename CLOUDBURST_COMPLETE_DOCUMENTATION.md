# CloudBurst Eduroam Signal Mapper - Complete Documentation

## 📋 Product Requirements Document (PRD)

### 1. Product Overview
**Product Name:** CloudBurst Eduroam Signal Mapper  
**Version:** 1.0.0  
**Target Audience:** FGCU students, faculty, and staff  
**Primary Use Case:** Real-time Wi-Fi signal quality mapping and visualization for campus connectivity optimization

### 2. Business Objectives
- **Primary Goal:** Create a crowdsourced Wi-Fi signal quality mapping system for FGCU's Holmes Hall
- **Secondary Goals:** 
  - Improve campus connectivity awareness
  - Enable data-driven network infrastructure decisions
  - Provide real-time connectivity insights to users

### 3. Core Features

#### 3.1 Interactive Heatmap Visualization
- **Real-time heatmap** showing Wi-Fi signal strength across campus
- **Dual visualization modes:**
  - Download speed visualization (0-100+ Mbps)
  - User rating visualization (1-5 stars)
- **Time-based filtering:**
  - Last 24 hours
  - Last 7 days
  - All time
- **Interactive map controls:**
  - Zoom, pan, and navigation
  - "My Location" button for precise positioning
  - Real-time location updates with accuracy indicators

#### 3.2 Data Submission System
- **Location capture:**
  - High-accuracy GPS positioning (±1-3 meters)
  - Automatic location detection
  - Manual location update capability
- **Signal quality rating:**
  - 5-star rating system (1-5 stars)
  - Visual star rating interface
- **Speed test integration:**
  - Download speed measurement
  - Upload speed measurement
  - Ping latency testing
- **Data validation:**
  - Real-time form validation
  - Error handling and user feedback
  - Duplicate submission prevention

#### 3.3 User Interface
- **Responsive design:**
  - Desktop-optimized layout
  - Mobile-friendly interface
  - Tablet compatibility
- **Modern UI components:**
  - Radix UI component library
  - Tailwind CSS styling
  - Smooth animations and transitions
- **Accessibility features:**
  - Screen reader compatibility
  - Keyboard navigation
  - High contrast support

### 4. Technical Architecture

#### 4.1 Frontend Stack
- **Framework:** React 18.3.1 with TypeScript
- **Routing:** Wouter 3.3.5
- **State Management:** TanStack Query 5.60.5
- **UI Library:** Radix UI components
- **Styling:** Tailwind CSS 3.4.17
- **Maps:** Leaflet.js 1.9.4 with heatmap visualization
- **Build Tool:** Vite 5.4.20

#### 4.2 Backend Stack
- **Runtime:** Node.js with Express 4.21.2
- **Database:** PostgreSQL with Supabase
- **ORM:** Drizzle ORM 0.39.1
- **Validation:** Zod 3.24.2
- **Development:** TypeScript 5.6.3 with tsx

#### 4.3 Database Schema
```sql
CREATE TABLE wifi_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    rating SMALLINT CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    download_mbps DECIMAL(10, 3) NOT NULL,
    upload_mbps DECIMAL(10, 3) NOT NULL,
    ping_ms DECIMAL(10, 3) NOT NULL,
    submission_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_wifi_location ON wifi_data (latitude, longitude);
CREATE INDEX idx_wifi_time ON wifi_data (submission_timestamp DESC);
```

### 5. API Endpoints

#### 5.1 Data Retrieval
- **GET /api/data**
  - Query parameters: `timeFilter` (24h|7d|all)
  - Returns: Aggregated Wi-Fi data for heatmap visualization
  - Response format: JSON array of location points with metrics

#### 5.2 Data Submission
- **POST /api/submit**
  - Body: Wi-Fi measurement data (latitude, longitude, rating, speeds, ping)
  - Returns: Created record with UUID and timestamp
  - Validation: Zod schema validation

#### 5.3 Speed Testing
- **POST /api/speed-test**
  - Body: Speed test results
  - Returns: Success confirmation
- **GET /api/ping**
  - Returns: Current timestamp for latency testing

### 6. File Structure

```
CloudBurst/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/              # Reusable UI components
│   │   │   ├── ui/                  # Radix UI component library
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── sheet.tsx
│   │   │   │   └── [30+ other components]
│   │   │   ├── HeatmapView.tsx      # Main map visualization
│   │   │   ├── SubmissionForm.tsx   # Data submission form
│   │   │   ├── FilterPanel.tsx      # Time/metric filters
│   │   │   ├── LegendCard.tsx       # Map legend
│   │   │   ├── RatingInput.tsx      # Star rating component
│   │   │   └── SpeedTestCard.tsx    # Speed test interface
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Main application page
│   │   │   └── not-found.tsx        # 404 error page
│   │   ├── hooks/
│   │   │   ├── use-mobile.tsx       # Mobile detection hook
│   │   │   └── use-toast.ts         # Toast notification hook
│   │   ├── lib/
│   │   │   ├── queryClient.ts       # TanStack Query configuration
│   │   │   └── utils.ts             # Utility functions
│   │   ├── App.tsx                  # Main app component
│   │   ├── main.tsx                 # Application entry point
│   │   └── index.css                # Global styles
│   └── index.html                   # HTML template
├── server/                          # Backend Express application
│   ├── index.ts                     # Main server file
│   ├── routes.ts                    # API route definitions
│   ├── db.ts                        # Database connection
│   ├── storage.ts                   # Database operations
│   ├── mockStorage.ts               # Mock data for development
│   └── vite.ts                      # Vite development server
├── shared/                          # Shared code between frontend/backend
│   └── schema.ts                    # Database schema and validation
├── migrations/                      # Database migration files
│   ├── 0000_high_nick_fury.sql
│   └── meta/
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── tailwind.config.ts               # Tailwind CSS configuration
├── vite.config.ts                   # Vite build configuration
├── drizzle.config.ts                # Drizzle ORM configuration
├── postcss.config.js                # PostCSS configuration
├── components.json                  # Radix UI component configuration
├── design_guidelines.md             # Design system documentation
├── SUPABASE_SQL_BUILD.sql           # Complete database schema
├── SUPABASE_SETUP.md                # Supabase setup instructions
├── ENVIRONMENT_SETUP.md             # Environment configuration guide
└── PROJECT_LAYOUT.md                # Detailed project structure
```

### 7. Key Components

#### 7.1 HeatmapView Component
**Purpose:** Main map visualization with interactive heatmap  
**Features:**
- Leaflet.js map integration
- Real-time heatmap rendering
- User location marker with accuracy circle
- "My Location" button for precise positioning
- Auto-centering on user location
- Zoom level 20 for 1-meter precision

**Key Props:**
```typescript
interface HeatmapViewProps {
  data: HeatPoint[];
  center?: [number, number];
  zoom?: number;
  onMapReady?: (map: any) => void;
  userLocation?: { lat: number; lng: number };
  onLocationUpdate?: (location: { lat: number; lng: number }) => void;
}
```

#### 7.2 SubmissionForm Component
**Purpose:** Data collection and submission interface  
**Features:**
- High-accuracy GPS location capture
- 5-star rating system
- Integrated speed testing
- Real-time validation
- Success/error feedback
- Location accuracy display

**Key Features:**
- `enableHighAccuracy: true` for precise positioning
- 10-second timeout for reliable location capture
- 5-minute cache to avoid repeated requests
- Detailed error handling for different failure scenarios

#### 7.3 FilterPanel Component
**Purpose:** Data filtering and visualization controls  
**Features:**
- Time range selection (24h, 7d, all)
- Metric selection (download speed, user rating)
- Real-time filter application
- Responsive design

### 8. Data Flow

#### 8.1 Data Submission Flow
1. User opens submission form
2. GPS location is automatically captured
3. User rates signal quality (1-5 stars)
4. Speed test is performed
5. Data is validated using Zod schema
6. Data is submitted to `/api/submit` endpoint
7. Database record is created
8. Heatmap is refreshed with new data
9. Success notification is displayed

#### 8.2 Data Visualization Flow
1. Application loads with default filters
2. Data is fetched from `/api/data` endpoint
3. Raw data is aggregated by location
4. Heatmap intensity is calculated based on selected metric
5. Leaflet heatmap layer is rendered
6. User interactions update filters
7. Data is re-fetched and re-rendered

### 9. Performance Optimizations

#### 9.1 Frontend Optimizations
- **Code splitting:** Vite-based build optimization
- **Lazy loading:** Component-level lazy loading
- **Memoization:** React.memo for expensive components
- **Query caching:** TanStack Query for API response caching
- **Bundle optimization:** Tree shaking and minification

#### 9.2 Backend Optimizations
- **Database indexing:** Optimized queries with proper indexes
- **Connection pooling:** Efficient database connections
- **Response compression:** Gzip compression for API responses
- **Caching:** HTTP caching headers for static assets

#### 9.3 Database Optimizations
- **Spatial indexing:** Location-based query optimization
- **Time-based indexing:** Efficient time range queries
- **Data aggregation:** Pre-computed aggregated data
- **Connection pooling:** Supabase connection optimization

### 10. Security Considerations

#### 10.1 Data Privacy
- **Location data:** Only coordinates stored, no personal identifiers
- **No user accounts:** Anonymous data collection
- **Data retention:** Configurable data retention policies
- **GDPR compliance:** Data deletion capabilities

#### 10.2 API Security
- **Input validation:** Zod schema validation for all inputs
- **Rate limiting:** Protection against abuse
- **CORS configuration:** Proper cross-origin resource sharing
- **Error handling:** Secure error messages without sensitive data

### 11. Deployment Architecture

#### 11.1 Development Environment
- **Local development:** Vite dev server with HMR
- **Database:** Supabase PostgreSQL instance
- **Environment variables:** Secure configuration management
- **Hot reloading:** Real-time code updates

#### 11.2 Production Considerations
- **Static hosting:** Frontend can be deployed to CDN
- **API hosting:** Node.js server deployment
- **Database:** Supabase managed PostgreSQL
- **Monitoring:** Application performance monitoring
- **Backup:** Automated database backups

### 12. Testing Strategy

#### 12.1 Unit Testing
- **Component testing:** React component unit tests
- **API testing:** Backend endpoint testing
- **Utility testing:** Helper function testing

#### 12.2 Integration Testing
- **API integration:** End-to-end API testing
- **Database integration:** Database operation testing
- **Map integration:** Leaflet.js integration testing

#### 12.3 User Testing
- **Usability testing:** User interface testing
- **Performance testing:** Load and stress testing
- **Accessibility testing:** WCAG compliance testing

### 13. Future Enhancements

#### 13.1 Phase 2 Features
- **User accounts:** Personalized data tracking
- **Historical analysis:** Trend analysis and reporting
- **Mobile app:** Native mobile application
- **Push notifications:** Real-time connectivity alerts

#### 13.2 Phase 3 Features
- **Machine learning:** Predictive connectivity modeling
- **Campus-wide expansion:** Multi-building support
- **Integration:** Campus network management integration
- **Analytics dashboard:** Administrative insights

### 14. Success Metrics

#### 14.1 User Engagement
- **Data submissions:** Number of data points collected
- **User retention:** Repeat usage patterns
- **Map interactions:** User engagement with visualization

#### 14.2 Technical Performance
- **Response times:** API response latency
- **Uptime:** System availability
- **Data accuracy:** GPS precision validation

#### 14.3 Business Impact
- **Campus connectivity:** Improved Wi-Fi coverage awareness
- **User satisfaction:** Signal quality improvements
- **Data insights:** Network optimization decisions

### 15. Technical Specifications

#### 15.1 System Requirements
- **Node.js:** 18.x or higher
- **PostgreSQL:** 13.x or higher
- **Browser support:** Chrome 90+, Firefox 88+, Safari 14+
- **Mobile support:** iOS 14+, Android 10+

#### 15.2 Dependencies
- **Frontend:** React, TypeScript, Tailwind CSS, Leaflet.js
- **Backend:** Express, Drizzle ORM, Zod, Supabase
- **Development:** Vite, tsx, TypeScript
- **UI:** Radix UI, Lucide React, Framer Motion

### 16. Configuration Files

#### 16.1 Environment Variables
```bash
# Database Configuration
DATABASE_URL=postgresql://postgres:password@db.project.supabase.co:5432/postgres

# Application Configuration
NODE_ENV=development
PORT=5000
```

#### 16.2 Package.json Scripts
```json
{
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "build": "vite build && esbuild server/index.ts --platform=node --packages=external --bundle --format=esm --outdir=dist",
    "start": "NODE_ENV=production node dist/index.js",
    "check": "tsc",
    "db:push": "drizzle-kit push"
  }
}
```

### 17. Getting Started

#### 17.1 Prerequisites
- Node.js 18.x+
- npm or yarn
- Supabase account
- Git

#### 17.2 Installation
```bash
# Clone repository
git clone <repository-url>
cd CloudBurst

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# Set up database
# Run SUPABASE_SQL_BUILD.sql in Supabase SQL Editor

# Start development server
npm run dev
```

#### 17.3 Development Workflow
1. **Code changes:** Edit files in `client/src/` or `server/`
2. **Hot reloading:** Changes automatically reload in browser
3. **Database changes:** Use `npm run db:push` for schema updates
4. **Testing:** Run tests with `npm test`
5. **Building:** Use `npm run build` for production build

### 18. Troubleshooting

#### 18.1 Common Issues
- **Database connection:** Verify DATABASE_URL format
- **Location access:** Check browser geolocation permissions
- **Map not loading:** Verify Leaflet.js CDN connection
- **Build errors:** Check TypeScript compilation errors

#### 18.2 Debug Tools
- **Browser DevTools:** Network and console debugging
- **Server logs:** Express server logging
- **Database queries:** Supabase query logging
- **Performance:** React DevTools profiling

---

## 🎯 Summary

CloudBurst Eduroam Signal Mapper is a comprehensive, production-ready application that provides real-time Wi-Fi signal quality mapping for campus environments. Built with modern web technologies and designed for scalability, it offers an intuitive user experience while maintaining high performance and data accuracy.

**Key Strengths:**
- ✅ **Real-time visualization** with interactive heatmaps
- ✅ **High-precision location** capture (±1-3 meters)
- ✅ **Modern tech stack** with TypeScript and React
- ✅ **Production-ready** with Supabase integration
- ✅ **Responsive design** for all devices
- ✅ **Comprehensive documentation** and setup guides

**Ready for deployment and further development!** 🚀
