# HOTEL TEMPLATER SERVER

This project is the backend API for the **Hotel Templater** client.

It exposes authentication, room types, availability, bookings and dashboard endpoints consumed by the React client.

![Hotel Templater screenshot](../HotelTemplater_Client/public/images/HotelTemplater.png)

## Getting started

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB running locally (or a connection string to a MongoDB instance)
- npm

### Installation

```bash
cd HotelTemplater_Server
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Then edit `.env` and replace the placeholder values with **your own secrets** (Mongo URI, JWT secret, Cloudinary, Stripe, etc.).  
Do **not** commit `.env` to source control.

### Running the API

```bash
npm run dev    # start with nodemon on PORT from .env (default 5000)
```

The API will be available at `http://localhost:5000/api` by default.

## Dependencies (server)

- **express**: HTTP server and routing.
- **mongoose**: ODM for MongoDB models (users, room types, inventory, bookings, etc.).
- **express-jwt** / **jsonwebtoken**: JWT authentication middleware and token signing.
- **bcryptjs**: Password hashing for user credentials.
- **cors**: Cross-origin resource sharing so the React client can call the API.
- **dotenv**: Loads `.env` configuration (Mongo URI, secrets, third‑party keys).
- **morgan**: HTTP request logging in development.
- **stripe**: Stripe API client for creating Checkout sessions and confirming payments.
- **cloudinary**, **multer**, **multer-storage-cloudinary**: Image upload and storage (room and profile images).
- **date-fns**: Date utilities (availability checks, seeding, analytics).

## Seed data

For development and demo purposes there are seed scripts under `scripts/`:

- `node scripts/seedAdmin.js` – creates/updates:
  - `admin@admin.com / Admin1` with role `admin`
  - `user@user.com / User1` with role `user`
- `npm run seed:room-types` – creates sample room types (suites, deluxe, standard, etc.)
- `npm run seed:availability` – fills `RoomInventory` with availability and maintenance days (visible in the calendar)
- `node scripts/seedBookings.js` – creates sample historical bookings for analytics (dashboard charts)

These scripts use **fake data only** (no real customer information).  
They are safe for local development and for future users who want to see a populated dashboard.  
If you deploy this project in production, you should either:

- Run your own customized seed scripts, or
- Skip seeding and create real data via the admin dashboard.

## Scripts

Main npm scripts defined in `package.json`:

- `npm start` – run the server with Node (intended for production‑style runs).
- `npm run dev` – start the server with `nodemon` for auto‑reload during development.
- `npm run seed` / `npm run seed:inventory` – run the main seed script (`seed.js`) to populate room types and inventory.
- `npm run seed:room-types` – seed only room types.
- `npm run seed:availability` – seed only room availability / maintenance ranges.
- `npm run backfill:room-types` – helper script to backfill room type data in existing databases.

#### ROUTES API WIP

| HTTP verb | URL                        | Request body | Action                        |
| --------- | -------------------------- | ------------ | ----------------------------- |
| GET       | `/api/projects`            | (empty)      | Returns all the projects      |
| POST      | `/api/projects`            | JSON         | Adds a new project            |
| GET       | `/api/projects/:projectId` | (empty)      | Returns the specified project |
| PUT       | `/api/projects/:projectId` | JSON         | Edits the specified project   |
| DELETE    | `/api/projects/:projectId` | (empty)      | Deletes the specified project |

#### MODELS API WIP

# Hotel Booking System API Documentation

## Authentication
All protected routes require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

## Room Inventory API

### Get All Room Inventory
```http
GET /api/inventory
```
Returns a list of all room inventory with room type details.

**Response:**
```json
[
  {
    "_id": "string",
    "roomTypeId": {
      "_id": "string",
      "name": "string",
      "type": "string",
      "basePrice": number
    },
    "totalQuantity": number,
    "availableQuantity": number,
    "status": "string",
    "notes": "string"
  }
]
```

### Get Inventory for Specific Room Type
```http
GET /api/inventory/:roomTypeId
```
Returns inventory details for a specific room type.

**Parameters:**
- `roomTypeId`: MongoDB ObjectId of the room type

**Response:**
```json
{
  "_id": "string",
  "roomTypeId": {
    "_id": "string",
    "name": "string",
    "type": "string",
    "basePrice": number
  },
  "totalQuantity": number,
  "availableQuantity": number,
  "status": "string",
  "notes": "string"
}
```

### Update Room Inventory
```http
PUT /api/inventory/:roomTypeId
```
Updates inventory details for a specific room type.

**Parameters:**
- `roomTypeId`: MongoDB ObjectId of the room type

**Request Body:**
```json
{
  "totalQuantity": number,
  "availableQuantity": number,
  "status": "active|maintenance|inactive",
  "notes": "string"
}
```

**Validation Rules:**
- `totalQuantity` must be a non-negative number
- `availableQuantity` must be a non-negative number
- `availableQuantity` cannot be greater than `totalQuantity`
- `status` must be one of: "active", "maintenance", "inactive"

### Check Room Availability
```http
POST /api/inventory/check-availability
```
Checks if rooms are available for specific dates.

**Request Body:**
```json
{
  "roomTypeId": "string",
  "checkIn": "YYYY-MM-DD",
  "checkOut": "YYYY-MM-DD",
  "numberOfRooms": number
}
```

**Validation Rules:**
- All fields are required
- Dates must be valid
- Check-out date must be after check-in date
- Number of rooms must be between 1 and 10

**Response:**
```json
{
  "available": boolean,
  "message": "string",
  "inventory": {
    "_id": "string",
    "roomTypeId": {
      "_id": "string",
      "name": "string",
      "type": "string",
      "basePrice": number
    },
    "totalQuantity": number,
    "availableQuantity": number,
    "status": "string",
    "notes": "string"
  }
}
```

## Bookings API

### Create New Booking
```http
POST /api/bookings
```
Creates a new booking for rooms.

**Request Body:**
```json
{
  "roomTypeId": "string",
  "checkIn": "YYYY-MM-DD",
  "checkOut": "YYYY-MM-DD",
  "numberOfRooms": number,
  "guestDetails": {
    "numberOfGuests": number,
    "contactEmail": "string",
    "contactPhone": "string"
  },
  "specialRequests": "string",
  "roomPreferences": {
    "floor": "any|ground|upper|top",
    "view": "any|ocean|garden|city|pool",
    "bedType": "any|king|queen|twin|suite",
    "notes": "string"
  }
}
```

**Validation Rules:**
- All fields are required
- Check-in date must be in the future
- Check-out date must be after check-in date
- Cannot book more than 1 year in advance
- Number of rooms must be between 1 and 10
- Valid email format required
- Valid phone number format required (minimum 10 digits)
- Number of guests must be at least 1

### Get All Bookings
```http
GET /api/bookings
```
Returns a list of all bookings (admin only).

**Response:**
```json
[
  {
    "_id": "string",
    "roomTypeId": {
      "_id": "string",
      "name": "string",
      "type": "string",
      "basePrice": number
    },
    "userId": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "checkIn": "YYYY-MM-DD",
    "checkOut": "YYYY-MM-DD",
    "numberOfRooms": number,
    "totalPrice": number,
    "status": "string",
    "guestDetails": {
      "numberOfGuests": number,
      "contactEmail": "string",
      "contactPhone": "string"
    },
    "specialRequests": "string",
    "roomPreferences": {
      "floor": "string",
      "view": "string",
      "bedType": "string",
      "notes": "string"
    },
    "earlyCheckIn": {
      "requested": boolean,
      "time": "string",
      "status": "string",
      "notes": "string"
    },
    "lateCheckOut": {
      "requested": boolean,
      "time": "string",
      "status": "string",
      "notes": "string"
    },
    "modifications": [
      {
        "type": "string",
        "oldValue": "mixed",
        "newValue": "mixed",
        "timestamp": "string",
        "status": "string",
        "notes": "string"
      }
    ],
    "createdAt": "string",
    "updatedAt": "string"
  }
]
```

### Get User's Bookings
```http
GET /api/bookings/my-bookings
```
Returns a list of bookings for the authenticated user.

**Response:**
Same as Get All Bookings, but filtered for the current user.

### Get Specific Booking
```http
GET /api/bookings/:bookingId
```
Returns details of a specific booking.

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Response:**
Single booking object (same structure as in Get All Bookings)

### Request Booking Modification
```http
POST /api/bookings/:bookingId/modify
```
Requests a modification to an existing booking.

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "type": "dates|rooms|guests|special_requests",
  "newValue": "mixed",
  "notes": "string"
}
```

**Validation Rules:**
- Booking must exist and be in 'pending' or 'confirmed' status
- User must be the owner of the booking
- Type must be one of: dates, rooms, guests, special_requests
- New value must be valid according to the type

### Request Early Check-in or Late Check-out
```http
POST /api/bookings/:bookingId/check-in-out
```
Requests early check-in or late check-out for a booking.

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "type": "earlyCheckIn|lateCheckOut",
  "time": "HH:MM",
  "notes": "string"
}
```

**Validation Rules:**
- Booking must exist and be in 'pending' or 'confirmed' status
- User must be the owner of the booking
- Time must be in HH:MM format

### Update Room Preferences
```http
PUT /api/bookings/:bookingId/preferences
```
Updates room preferences for a booking.

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "floor": "any|ground|upper|top",
  "view": "any|ocean|garden|city|pool",
  "bedType": "any|king|queen|twin|suite",
  "notes": "string"
}
```

**Validation Rules:**
- Booking must exist and be in 'pending' or 'confirmed' status
- User must be the owner of the booking

### Admin: Review Booking Modification
```http
PUT /api/bookings/:bookingId/modifications/:modificationId/review
```
Reviews and processes a booking modification request (admin only).

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking
- `modificationId`: MongoDB ObjectId of the modification request

**Request Body:**
```json
{
  "status": "approved|rejected",
  "notes": "string"
}
```

**Validation Rules:**
- User must be an admin
- Booking must exist
- Modification request must exist and be in 'pending' status

### Admin: Review Early Check-in/Late Check-out Request
```http
PUT /api/bookings/:bookingId/check-in-out/review
```
Reviews and processes an early check-in or late check-out request (admin only).

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "type": "earlyCheckIn|lateCheckOut",
  "status": "approved|rejected",
  "notes": "string"
}
```

**Validation Rules:**
- User must be an admin
- Booking must exist
- Request must exist and be in 'pending' status

### Cancel Booking
```http
PUT /api/bookings/:bookingId/cancel
```
Cancels a specific booking.

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "reason": "string"
}
```

**Validation Rules:**
- Booking must exist
- User must be the owner or an admin
- Booking cannot be already cancelled or completed

### Update Booking Status
```http
PUT /api/bookings/:bookingId/status
```
Updates the status of a booking (admin only).

**Parameters:**
- `bookingId`: MongoDB ObjectId of the booking

**Request Body:**
```json
{
  "status": "string"
}
```

**Validation Rules:**
- User must be an admin
- Booking must exist

## Error Responses
All endpoints may return the following error responses:

```json
{
  "message": "string"
}
```

**Status Codes:**
- 400: Bad Request (validation errors)
- 401: Unauthorized (no token or invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource not found)
- 500: Internal Server Error

## TODO (legacy notes)

- ~~Booking for rooms~~
- Booking for services (restaurant tickets)
- ~~Dashboard to another client~~
- ~~Admin and guest users~~
- Show/hide components and pages
- Organize code