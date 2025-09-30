-- CloudBurst Eduroam Signal Mapper - Supabase PostgreSQL Schema
-- This schema is optimized for geospatial and time-series analysis

CREATE TABLE wifi_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    -- Location Data (High precision for clustering)
    latitude DECIMAL(10, 7) NOT NULL,
    longitude DECIMAL(10, 7) NOT NULL,
    -- Metrics
    rating SMALLINT CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    download_mbps DECIMAL(10, 3) NOT NULL,
    upload_mbps DECIMAL(10, 3) NOT NULL,
    ping_ms DECIMAL(10, 3) NOT NULL,
    -- Metadata
    submission_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index creation for geospatial and time-series queries (required for heatmaps/filters)
CREATE INDEX idx_wifi_location ON wifi_data (latitude, longitude);
CREATE INDEX idx_wifi_time ON wifi_data (submission_timestamp DESC);

-- Optional: Add RLS (Row Level Security) if needed
-- ALTER TABLE wifi_data ENABLE ROW LEVEL SECURITY;

-- Optional: Create a policy for public read access
-- CREATE POLICY "Allow public read access" ON wifi_data FOR SELECT USING (true);

-- Optional: Create a policy for public insert access
-- CREATE POLICY "Allow public insert access" ON wifi_data FOR INSERT WITH CHECK (true);
