-- =====================================================
-- CloudBurst Eduroam Signal Mapper - Supabase Database
-- =====================================================
-- Copy and paste this entire code into your Supabase SQL Editor
-- This creates the complete database schema for your project

-- Drop table if it exists (for clean setup)
DROP TABLE IF EXISTS wifi_data CASCADE;

-- Create the main wifi_data table
CREATE TABLE wifi_data (
    -- Primary Key
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Location Data (High precision for geospatial clustering)
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    
    -- Signal Quality Metrics
    rating SMALLINT CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    download_mbps DECIMAL(10, 3) NOT NULL,
    upload_mbps DECIMAL(10, 3) NOT NULL,
    ping_ms DECIMAL(10, 3) NOT NULL,
    
    -- Metadata
    submission_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create performance indexes for fast queries
CREATE INDEX idx_wifi_location ON wifi_data (latitude, longitude);
CREATE INDEX idx_wifi_time ON wifi_data (submission_timestamp DESC);

-- Optional: Enable Row Level Security (RLS)
-- Uncomment these lines if you want to add security policies
-- ALTER TABLE wifi_data ENABLE ROW LEVEL SECURITY;

-- Optional: Create policies for public access
-- Uncomment these lines if you want public read/write access
-- CREATE POLICY "Allow public read access" ON wifi_data FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert access" ON wifi_data FOR INSERT WITH CHECK (true);

-- =====================================================
-- VERIFICATION QUERIES (Optional - run these to test)
-- =====================================================

-- Check if table was created successfully
SELECT 
    table_name, 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'wifi_data' 
ORDER BY ordinal_position;

-- Check if indexes were created
SELECT 
    indexname, 
    indexdef 
FROM pg_indexes 
WHERE tablename = 'wifi_data';

-- =====================================================
-- SAMPLE DATA INSERT (Optional - for testing)
-- =====================================================

-- Insert some sample data points around Holmes Hall, FGCU
INSERT INTO wifi_data (latitude, longitude, rating, download_mbps, upload_mbps, ping_ms) VALUES
-- Holmes Hall area (main building)
(26.4619, -81.7724, 5, 85.2, 42.1, 12.5),
(26.4620, -81.7725, 4, 72.8, 38.9, 15.2),
(26.4618, -81.7723, 3, 45.6, 22.3, 28.7),

-- Library area
(26.4625, -81.7718, 4, 68.4, 35.2, 18.3),
(26.4626, -81.7719, 5, 92.1, 48.7, 11.8),

-- Arts Building area
(26.4615, -81.7730, 2, 28.9, 15.6, 45.2),
(26.4616, -81.7731, 3, 38.4, 19.8, 35.7),

-- Bower School of Music
(26.4622, -81.7728, 4, 65.3, 32.1, 22.4),
(26.4623, -81.7729, 5, 88.7, 44.3, 14.6);

-- =====================================================
-- USEFUL QUERIES FOR YOUR APPLICATION
-- =====================================================

-- Query 1: Get all data points (for heatmap)
-- This is what your /api/data endpoint will use
SELECT 
    latitude,
    longitude,
    AVG(rating) as avg_rating,
    AVG(download_mbps) as avg_download_mbps,
    AVG(upload_mbps) as avg_upload_mbps,
    AVG(ping_ms) as avg_ping_ms,
    COUNT(*) as count
FROM wifi_data 
GROUP BY latitude, longitude
ORDER BY count DESC;

-- Query 2: Get recent data (last 24 hours)
-- This is what your time filter will use
SELECT * FROM wifi_data 
WHERE submission_timestamp >= NOW() - INTERVAL '24 hours'
ORDER BY submission_timestamp DESC;

-- Query 3: Get data for last 7 days
SELECT * FROM wifi_data 
WHERE submission_timestamp >= NOW() - INTERVAL '7 days'
ORDER BY submission_timestamp DESC;

-- Query 4: Get aggregated data by time period (exactly what your app needs)
SELECT 
    ROUND(CAST(latitude AS NUMERIC), 5) as rounded_lat,
    ROUND(CAST(longitude AS NUMERIC), 5) as rounded_lng,
    AVG(rating) as avg_rating,
    AVG(download_mbps) as avg_download_mbps,
    AVG(upload_mbps) as avg_upload_mbps,
    AVG(ping_ms) as avg_ping_ms,
    COUNT(*) as count
FROM wifi_data 
WHERE submission_timestamp >= NOW() - INTERVAL '7 days'  -- Change to '24 hours' or remove for all time
GROUP BY ROUND(CAST(latitude AS NUMERIC), 5), ROUND(CAST(longitude AS NUMERIC), 5)
ORDER BY count DESC;

-- =====================================================
-- COMPLETION MESSAGE
-- =====================================================
-- After running this SQL, your database will be ready!
-- 
-- Next steps:
-- 1. Copy your DATABASE_URL from Supabase Settings > Database
-- 2. Set it as an environment variable in your project
-- 3. Restart your server - it will automatically use the real database
-- 4. Test by submitting data through your app!
