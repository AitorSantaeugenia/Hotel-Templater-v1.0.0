## Hotel Templater – Client

React frontend for **Hotel Templater v1.0.0**, a hotel booking site with:

- An availability calendar backed by real inventory
- A Stripe test-payment flow
- A role‑based dashboard for admins and regular users
- Everything you need to spin up your own small hotel, B&B or rental property site with bookings, payments and basic content management.

![Hotel Templater screenshot](public/images/HotelTemplater.png)

### Stack

- **Frontend framework**: React 17 (Create React App)
- **Routing**: `react-router-dom` v5
- **Styling**: `styled-components`, some plain CSS
- **HTTP client**: `axios`
- **UI helpers**: `react-icons`, `react-toastify`
- **Payment**: Stripe Checkout (test mode)
- **Backend (separate project)**: Node.js + Express
- **Database**: MongoDB (via Mongoose models)
- **Auth**: JWT with role-based access (admin / user)

In other words, this is the **MERN stack**:

- **M**ongoDB – room types, availability, bookings, users
- **E**xpress – REST API and business logic
- **R**eact – this client app
- **N**ode.js – server runtime

The client talks to the Node/Express API in `HotelTemplater_Server`.

## Dependencies (client)

- **react**, **react-dom**: Core React UI library and DOM renderer.
- **react-router-dom**: Client-side routing (public pages, `/profile`, `/dashboard`, etc.).
- **styled-components**: Component-scoped styles for layout, forms, dashboard and calendar UI.
- **axios**: HTTP client used to call the backend API.
- **react-toastify**: Toast notifications for success and error messages.
- **react-icons**: Icon set used across the UI (nav, dashboard, bookings, etc.).
- **date-fns**: Date utilities used in the client (when needed alongside server logic).
- **react-bootstrap** / **bootstrap** / **mdbreact**: Legacy layout and components used in some existing pages.

## Core features

### 📅 Booking calendar and availability

- Rooms are defined in the backend (room types with capacity, price, amenities and images).
- Availability is stored per day in a `RoomInventory` collection.
- The calendar:
  - Shows **available**, **booked** and **maintenance** dates with different colours.
  - Prevents selecting ranges that cross maintenance or already booked days.
  - Calculates number of nights and total price from the selected dates and room type.

### 💳 Booking and payment flow

1. User selects dates and room type from the calendar.
2. A **booking details** page (`/booking-details`) collects:
   - Guest names
   - Contact email and phone
   - Optional special requests  
   The invoice summary on this page spans the full width for easier reading.
3. The client creates a booking in status `pending` and starts a **Stripe Checkout** session (test mode).
4. After Stripe redirects back, the **Booking confirmation** page:
   - Confirms payment
   - Updates the booking to `confirmed`
   - Shows an invoice/summary with a print‑friendly option.

### 👥 Roles and permissions

#### Guest (not logged in)

- Can browse:
  - Home
  - Rooms
  - Services
  - Contact
- Can search availability, but must log in to complete a booking and pay.

#### Registered user

- Can:
  - Complete bookings and pay via Stripe (test).
  - Manage a **public profile** at `/profile`:
    - Update name and profile image
    - See **My bookings** (with a redesigned card layout and room details).
  - Open any booking confirmation they own.

#### Admin

- In addition to user capabilities, admins see a **Dashboard** at `/dashboard`:
  - **Rooms**: create, update and remove room types with:
    - Type, bed type, capacity, size, floor, view, base price
    - Amenities, house rules, images and status
  - **Bookings**:
    - Table with all bookings (guest, email, room, dates, guests, total, status, payment).
  - **Dashboard home**:
    - Summary metrics (total revenue, total bookings, paid bookings).
    - Simple charts:
      - Bookings by day (last 14 days)
      - Revenue by month (last 6 months)
  - **Profile**: admin profile within the dashboard (`/dashboard/perfil`).

## Getting started

### 1. Install dependencies

```bash
cd Project3_IH_client-main
npm install
```

### 2. Environment variables

Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

`REACT_APP_API_URL` should point to the server API, for example:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Run the app

```bash
npm start
```

The client will be available at `http://localhost:3000`.

## Demo users and seed data

The backend provides seed scripts that create example users and data:

- Admin user: `admin@admin.com` / `Admin1`
- Regular user: `user@user.com` / `User1`

These are intended **only for local development and demos**.  
For how to run the seeds and what they create (room types, availability, bookings), see the **server README**:  
`HotelTemplater_Server/README.md`