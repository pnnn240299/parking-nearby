-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create parkings table
CREATE TABLE parkings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    address TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    location GEOMETRY(Point, 4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)) STORED,
    total_slots INTEGER NOT NULL,
    available_slots INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

-- Create spatial index on location column
CREATE INDEX idx_parkings_location ON parkings USING GIST (location);

-- Create index on latitude and longitude for faster queries
CREATE INDEX idx_parkings_lat_lng ON parkings (latitude, longitude);
