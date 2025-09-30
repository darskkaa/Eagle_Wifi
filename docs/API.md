# 🔌 API Documentation

This document describes the REST API endpoints for the CloudBurst FGCU WiFi Mapper.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, no authentication is required. All endpoints are publicly accessible.

## Endpoints

### 📊 Get Aggregated WiFi Data

**GET** `/data`

Retrieves aggregated WiFi signal data for the heatmap visualization.

#### Query Parameters

| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| `timeFilter` | string | Time range filter (`24h`, `7d`, `all`) | `all` |

#### Example Request

```bash
curl "http://localhost:5000/api/data?timeFilter=7d"
```

#### Example Response

```json
[
  {
    "latitude": 26.4619,
    "longitude": -81.7724,
    "avgRating": 4.2,
    "avgDownloadMbps": 45.6,
    "avgUploadMbps": 23.1,
    "avgPingMs": 15.3,
    "count": 12
  }
]
```

#### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `latitude` | number | Latitude coordinate |
| `longitude` | number | Longitude coordinate |
| `avgRating` | number | Average user rating (1-5) |
| `avgDownloadMbps` | number | Average download speed in Mbps |
| `avgUploadMbps` | number | Average upload speed in Mbps |
| `avgPingMs` | number | Average ping in milliseconds |
| `count` | number | Number of data points aggregated |

---

### 📝 Submit WiFi Data

**POST** `/submit`

Submits a new WiFi measurement to the database.

#### Request Body

```json
{
  "latitude": 26.4619,
  "longitude": -81.7724,
  "rating": 4,
  "downloadMbps": 45.6,
  "uploadMbps": 23.1,
  "pingMs": 15.3
}
```

#### Request Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `latitude` | number | Yes | Latitude coordinate (-90 to 90) |
| `longitude` | number | Yes | Longitude coordinate (-180 to 180) |
| `rating` | number | Yes | User rating (1-5) |
| `downloadMbps` | number | Yes | Download speed in Mbps (0-1000) |
| `uploadMbps` | number | Yes | Upload speed in Mbps (0-1000) |
| `pingMs` | number | Yes | Ping in milliseconds (1-500) |

#### Example Request

```bash
curl -X POST "http://localhost:5000/api/submit" \
  -H "Content-Type: application/json" \
  -d '{
    "latitude": 26.4619,
    "longitude": -81.7724,
    "rating": 4,
    "downloadMbps": 45.6,
    "uploadMbps": 23.1,
    "pingMs": 15.3
  }'
```

#### Example Response

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "latitude": "26.4619",
  "longitude": "-81.7724",
  "rating": 4,
  "downloadMbps": "45.6",
  "uploadMbps": "23.1",
  "pingMs": "15.3",
  "submissionTimestamp": "2024-01-15T10:30:00.000Z"
}
```

---

### 🏓 Ping Test

**GET** `/ping`

Simple ping test endpoint for network latency measurement.

#### Example Request

```bash
curl "http://localhost:5000/api/ping"
```

#### Example Response

```json
{
  "timestamp": 1705312200000
}
```

---

### 🚀 Speed Test

**POST** `/speed-test`

Handles speed test data upload for measurement.

#### Request Body

```json
{
  "data": "test data string"
}
```

#### Example Request

```bash
curl -X POST "http://localhost:5000/api/speed-test" \
  -H "Content-Type: application/json" \
  -d '{"data": "test data"}'
```

#### Example Response

```json
{
  "success": true,
  "received": 9
}
```

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request

```json
{
  "error": "Validation failed",
  "details": [
    {
      "field": "latitude",
      "message": "Latitude must be between -90 and 90"
    }
  ]
}
```

### 500 Internal Server Error

```json
{
  "error": "Failed to insert wifi data"
}
```

## Rate Limiting

Currently, no rate limiting is implemented. This may be added in future versions.

## CORS

The API supports CORS for cross-origin requests from the frontend application.

## Data Validation

All input data is validated using Zod schemas:

- **Latitude**: Must be between -90 and 90
- **Longitude**: Must be between -180 and 180
- **Rating**: Must be between 1 and 5
- **Download/Upload Speed**: Must be positive and less than 1000 Mbps
- **Ping**: Must be between 1 and 500 milliseconds

## Database Schema

The API uses the following database table structure:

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
```
