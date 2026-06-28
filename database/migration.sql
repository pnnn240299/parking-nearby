-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Drop existing table if exists to recreate with PostGIS support
DROP TABLE IF EXISTS parkings CASCADE;

-- Create parkings table with PostGIS location column
CREATE TABLE parkings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    address TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    location GEOMETRY(Point, 4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)) STORED,
    total_slots INTEGER NOT NULL,
    available_slots INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create spatial index on location column
CREATE INDEX idx_parkings_location ON parkings USING GIST (location);

-- Create index on latitude and longitude for faster queries
CREATE INDEX idx_parkings_lat_lng ON parkings (latitude, longitude);

-- Create trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_parkings_updated_at BEFORE UPDATE ON parkings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
