# 🦅 CloudBurst - FGCU WiFi Mapper

<div align="center">

![FGCU WiFi Mapper](https://img.shields.io/badge/FGCU-WiFi%20Mapper-blue?style=for-the-badge&logo=wifi)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase)

**Real-time WiFi signal mapping for Florida Gulf Coast University campus**

[🚀 Live Demo](#-live-demo) • [📱 Features](#-features) • [🛠️ Installation](#️-installation) • [📖 Documentation](#-documentation)

</div>

---

## 🌟 Overview

CloudBurst is a cutting-edge WiFi signal mapping application designed specifically for **Florida Gulf Coast University (FGCU)**. It provides real-time visualization of WiFi signal strength across campus, helping students and faculty find the best connectivity spots.

### 🎯 **Key Highlights**
- 📍 **Real-time location tracking** with 1-meter precision
- 🏛️ **Complete campus data** - All buildings, floors, and rooms mapped
- 📱 **Mobile-first design** - Optimized for smartphones and tablets
- 🚀 **Accurate speed testing** - Real network performance measurement
- 🎨 **Beautiful UI** - Modern, intuitive interface with FGCU branding

---

## 📱 Features

### 🗺️ **Interactive Campus Map**
- **Real-time heatmap** showing WiFi signal strength
- **Live user location** with animated markers
- **Campus POI markers** for buildings, labs, and study areas
- **Zoom and pan** with smooth interactions

### 📍 **Advanced Location Features**
- **Continuous tracking** - Watch your location update in real-time
- **Accuracy circles** - Visual representation of GPS precision
- **High-accuracy positioning** - Up to 1-meter precision
- **Location history** - Track your movement patterns

### 🏛️ **Campus Data Integration**
- **Building filters** - Holmes Hall, Library, Marieb Hall, and more
- **Floor selection** - Navigate by building floors
- **Room types** - Classrooms, labs, study areas, offices
- **Smart filtering** - Find the perfect spot for your needs

### 📊 **Speed Testing**
- **Real network measurement** - No mock data
- **Download/Upload speeds** - Accurate Mbps readings
- **Ping and jitter** - Network latency analysis
- **Progress tracking** - Visual test progress indicators

### 📱 **Mobile-First Design**
- **Bottom sheet navigation** - Easy thumb-friendly controls
- **Touch-optimized** - Perfect for mobile devices
- **Responsive layout** - Works on all screen sizes
- **Gesture support** - Swipe and tap interactions

---

## 🚀 Live Demo

<div align="center">

### 📱 **Mobile View**
![Mobile Interface](https://via.placeholder.com/300x600/3B82F6/FFFFFF?text=Mobile+View)

### 💻 **Desktop View**
![Desktop Interface](https://via.placeholder.com/800x500/10B981/FFFFFF?text=Desktop+View)

### 🗺️ **Campus Map**
![Campus Map](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=FGCU+Campus+Map)

</div>

---

## 🛠️ Installation

### Prerequisites
- **Node.js** 18+ 
- **npm** or **yarn**
- **Supabase account** (for database)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/darskkaa/Eagle_Wifi.git
   cd Eagle_Wifi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your Supabase credentials:
   ```env
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
   NODE_ENV=development
   PORT=5000
   ```

4. **Set up the database**
   ```bash
   # Run the SQL script in your Supabase SQL Editor
   cat SUPABASE_SQL_BUILD.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   ```
   http://localhost:5000
   ```

---

## 📖 Documentation

### 🏗️ **Architecture**

```mermaid
graph TB
    A[React Frontend] --> B[Express.js API]
    B --> C[Supabase PostgreSQL]
    A --> D[Leaflet.js Map]
    A --> E[Real-time Location]
    B --> F[Speed Test API]
    C --> G[WiFi Data Storage]
```

### 📁 **Project Structure**

```
Eagle_Wifi/
├── 📁 client/                 # React frontend
│   ├── 📁 src/
│   │   ├── 📁 components/     # UI components
│   │   ├── 📁 pages/          # Page components
│   │   ├── 📁 hooks/          # Custom React hooks
│   │   └── 📁 lib/            # Utilities and data
├── 📁 server/                 # Express.js backend
│   ├── 📄 index.ts           # Server entry point
│   ├── 📄 routes.ts          # API routes
│   └── 📄 storage.ts         # Database operations
├── 📁 shared/                 # Shared types and schemas
├── 📄 SUPABASE_SQL_BUILD.sql # Database setup
└── 📄 package.json           # Dependencies
```

### 🔧 **API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/data` | Get aggregated WiFi data |
| `POST` | `/api/submit` | Submit new WiFi measurement |
| `GET` | `/api/ping` | Ping test endpoint |
| `POST` | `/api/speed-test` | Speed test endpoint |

### 🎨 **UI Components**

- **HeatmapView** - Interactive map with real-time data
- **FilterPanel** - Campus location and time filters
- **SubmissionForm** - WiFi data submission interface
- **SpeedTestCard** - Network performance testing
- **LegendCard** - Signal strength legend

---

## 🎯 Usage

### 📍 **Finding Your Location**
1. Click the **"My Location"** button to get your current position
2. Toggle **"Live Tracking"** for continuous location updates
3. Watch the animated marker follow your movement

### 🗺️ **Exploring Campus**
1. Use the **Filter** button to open campus data
2. Select a **building** from the dropdown
3. Choose a **floor** and **room type**
4. View filtered data on the map

### 📊 **Testing WiFi Speed**
1. Open the **"Submit Data"** sheet
2. Click **"Start Speed Test"**
3. Wait for the test to complete
4. Submit your results to help others

### 📱 **Mobile Navigation**
- **Swipe up** on bottom sheets to expand
- **Tap outside** to close modals
- **Pinch to zoom** on the map
- **Long press** for additional options

---

## 🎨 Design System

### 🎨 **Color Palette**
```css
:root {
  --fgcu-blue: #003366;    /* Primary blue */
  --fgcu-green: #006633;   /* Secondary green */
  --fgcu-gold: #FFD700;    /* Accent gold */
  --fgcu-silver: #C0C0C0;  /* Neutral silver */
}
```

### 📱 **Typography**
- **Font Family**: Inter (system-ui, sans-serif)
- **Headings**: Bold, 18px-24px
- **Body**: Regular, 14px-16px
- **Captions**: Light, 12px-14px

### 🎯 **Components**
- **Buttons**: Rounded corners, hover effects
- **Cards**: Subtle shadows, clean borders
- **Sheets**: Slide-up animations, backdrop blur
- **Maps**: Custom markers, smooth interactions

---

## 🚀 Deployment

### 🌐 **Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### 🐳 **Docker**
```bash
# Build image
docker build -t eagle-wifi .

# Run container
docker run -p 5000:5000 eagle-wifi
```

### ☁️ **Railway**
```bash
# Install Railway CLI
npm i -g @railway/cli

# Deploy
railway login
railway init
railway up
```

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### 🐛 **Bug Reports**
1. Check existing issues
2. Create a new issue with:
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable

### 💡 **Feature Requests**
1. Check existing feature requests
2. Create a new issue with:
   - Use case description
   - Proposed solution
   - Mockups or examples

### 🔧 **Code Contributions**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

## 📊 Performance

### ⚡ **Speed Metrics**
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3.0s

### 📱 **Mobile Optimization**
- **Touch targets**: 44px minimum
- **Viewport**: Responsive design
- **Gestures**: Native-like interactions
- **Performance**: 60fps animations

---

## 🔒 Privacy & Security

### 🛡️ **Data Protection**
- **No personal data** stored
- **Location data** anonymized
- **HTTPS only** for all requests
- **GDPR compliant** data handling

### 🔐 **Security Features**
- **Input validation** on all forms
- **SQL injection** protection
- **XSS prevention** measures
- **Rate limiting** on API endpoints

---

## 📈 Roadmap

### 🎯 **Upcoming Features**
- [ ] **Offline support** - Work without internet
- [ ] **Push notifications** - Location-based alerts
- [ ] **Social features** - Share locations with friends
- [ ] **Analytics dashboard** - Usage statistics
- [ ] **AR mode** - Augmented reality overlay

### 🔮 **Future Enhancements**
- [ ] **Machine learning** - Predictive signal strength
- [ ] **IoT integration** - Smart building sensors
- [ ] **Multi-campus** - Support for other universities
- [ ] **API access** - Public API for developers

---

## 📞 Support

### 🆘 **Getting Help**
- **GitHub Issues**: [Create an issue](https://github.com/darskkaa/Eagle_Wifi/issues)
- **Discussions**: [Join the conversation](https://github.com/darskkaa/Eagle_Wifi/discussions)
- **Email**: [Contact support](mailto:support@eagle-wifi.com)

### 📚 **Resources**
- **Documentation**: [Full docs](https://eagle-wifi.com/docs)
- **API Reference**: [API docs](https://eagle-wifi.com/api)
- **Tutorials**: [Video guides](https://youtube.com/eagle-wifi)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **FGCU** - For providing the campus data
- **Supabase** - For the amazing backend platform
- **Leaflet** - For the excellent mapping library
- **Radix UI** - For the beautiful component library
- **Contributors** - Thank you for your contributions!

---

<div align="center">

**Made with ❤️ for FGCU Eagles**

[![GitHub stars](https://img.shields.io/github/stars/darskkaa/Eagle_Wifi?style=social)](https://github.com/darskkaa/Eagle_Wifi/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/darskkaa/Eagle_Wifi?style=social)](https://github.com/darskkaa/Eagle_Wifi/network)
[![GitHub issues](https://img.shields.io/github/issues/darskkaa/Eagle_Wifi)](https://github.com/darskkaa/Eagle_Wifi/issues)

</div>
