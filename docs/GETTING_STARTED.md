# 🚀 Getting Started with CloudBurst

Welcome to CloudBurst, the FGCU WiFi Mapper! This guide will help you get up and running quickly.

## 📋 Prerequisites

Before you begin, make sure you have:

- **Node.js** 18.0 or higher
- **npm** 8.0 or higher (comes with Node.js)
- **Git** for version control
- **A Supabase account** (free tier works fine)

## 🛠️ Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/darskkaa/Eagle_Wifi.git
cd Eagle_Wifi
```

### 2. Install Dependencies

```bash
npm install
```

This will install all the required packages for both frontend and backend.

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database Configuration
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres

# Server Configuration
NODE_ENV=development
PORT=5000
```

### 4. Set Up Supabase Database

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your database URL from the project settings
3. Open the SQL Editor in your Supabase dashboard
4. Copy and paste the contents of `SUPABASE_SQL_BUILD.sql`
5. Run the SQL script to create the necessary tables

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 🎯 First Steps

### 1. Allow Location Access
When you first open the app, you'll be prompted to allow location access. This is required for:
- Real-time location tracking
- Accurate WiFi signal mapping
- Campus navigation

### 2. Test the Speed Test
1. Click the "Submit Data" button
2. Run a speed test to see how it works
3. Submit your first data point

### 3. Explore Campus Data
1. Click the "Filter" button
2. Select different buildings and floors
3. See how the map updates with filtered data

## 🔧 Troubleshooting

### Common Issues

**"Database connection failed"**
- Check your `DATABASE_URL` in `.env.local`
- Ensure your Supabase project is active
- Verify the SQL schema was run successfully

**"Location not found"**
- Make sure location services are enabled
- Try refreshing the page
- Check browser permissions

**"Speed test failed"**
- Check your internet connection
- Ensure the server is running
- Try again in a few seconds

### Getting Help

If you encounter any issues:
1. Check the [GitHub Issues](https://github.com/darskkaa/Eagle_Wifi/issues)
2. Create a new issue with details
3. Join our [Discussions](https://github.com/darskkaa/Eagle_Wifi/discussions)

## 🎉 You're Ready!

Congratulations! You now have CloudBurst running locally. Explore the features and start mapping WiFi signals across the FGCU campus!

## 📚 Next Steps

- Read the [API Documentation](API.md)
- Check out the [Component Guide](COMPONENTS.md)
- Learn about [Deployment](DEPLOYMENT.md)
