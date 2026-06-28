# Parking Nearby Demo

A demo application for finding parking spots near your location using Next.js, PostgreSQL, and PostGIS.

## Tech Stack

- **Frontend**: Next.js 14, TailwindCSS, Leaflet, React Leaflet
- **Backend**: Next.js 14 API Routes, Prisma ORM
- **Database**: PostgreSQL with PostGIS (Neon)

## Features

- Display map with OpenStreetMap tiles
- Get user's current GPS location
- Search for nearby parking spots within selectable radius (500m, 1km, 3km, 5km)
- Display parking markers on map with popups showing details
- List nearby parking spots with distance, available slots, and price

## Database Schema

### parkings table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | VARCHAR | Parking name |
| address | TEXT | Parking address |
| latitude | DOUBLE | Latitude coordinate |
| longitude | DOUBLE | Longitude coordinate |
| location | GEOMETRY(Point,4326) | PostGIS geometry (auto-generated) |
| total_slots | INTEGER | Total parking slots |
| available_slots | INTEGER | Available parking slots |
| price | DECIMAL(10,2) | Price per hour |

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

1. Create a PostgreSQL database with PostGIS extension on [Neon](https://neon.tech)
2. Copy the connection string and add it to `.env` file:

```env
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
```

3. Run the migration to create the parkings table:

```bash
psql $DATABASE_URL < database/migration.sql
```

4. Seed the database with sample data:

```bash
psql $DATABASE_URL < database/seed.sql
```

### 3. Generate Prisma Client

```bash
npx prisma generate
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### GET /api/parkings
Get all parking spots.

### GET /api/parkings/:id
Get a specific parking spot by ID.

### GET /api/parkings/nearby?lat={lat}&lng={lng}&radius={radius}
Get parking spots within a specified radius from a location.

**Parameters:**
- `lat`: Latitude of the center point
- `lng`: Longitude of the center point
- `radius`: Search radius in meters

**Example:**
```
GET /api/parkings/nearby?lat=10.776&lng=106.700&radius=3000
```

## PostGIS Query

The nearby search uses PostGIS spatial queries:

```sql
SELECT
    id,
    name,
    address,
    available_slots,
    price,
    ST_Distance(
        location::geography,
        ST_SetSRID(ST_MakePoint($1,$2),4326)::geography
    ) AS distance
FROM parkings
WHERE ST_DWithin(
    location::geography,
    ST_SetSRID(ST_MakePoint($1,$2),4326)::geography,
    $3
)
ORDER BY distance;
```

## Deployment

### Frontend & Backend (Vercel)

1. Push your code to GitHub
2. Import project to Vercel
3. Add `DATABASE_URL` environment variable in Vercel settings
4. Deploy

### Database (Neon PostgreSQL)

The database is already hosted on Neon with PostGIS support.

## Sample Data

The seed data includes 20 parking locations in Ho Chi Minh City:
- Bitexco Parking
- Saigon Centre Parking
- Takashimaya Parking
- Vincom Dong Khoi
- Landmark 81 Parking
- And 15 more...

## Future Enhancements (Optional)

- Search by parking name
- Filter by price range
- Filter by available slots
- Google Maps directions integration
- Real-time slot availability updates
- CRUD for managing parking spots
