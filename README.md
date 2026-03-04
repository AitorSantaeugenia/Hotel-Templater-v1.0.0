## Hotel Templater – Full Project

Hotel Templater is a small **hotel / B&B / rental property booking system**. It lets you:

- Manage rooms and availability through an admin dashboard.
- Offer a public booking flow with a real availability calendar.
- Take payments in **Stripe test mode**.

The project is split into two apps that you can deploy together or separately.
- [HotelTemplater_Client](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Client).
- [HotelTemplater_Server](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Server).

<p align="center">
  <img src="HotelTemplater_Client/public/images/HotelTemplater.png" alt="Hotel Templater screenshot" width="800" />
</p>

### Client (React frontend)

Folder: `HotelTemplater_Client`  
More details: see the client README at `HotelTemplater_Client/README.md` and the GitHub folder at [HotelTemplater_Client](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Client).

Key points:

- React SPA with public pages (home, rooms, services, contact).
- Availability calendar backed by the API (room types + inventory).
- Booking flow with a booking details/invoice step and Stripe Checkout (test).
- Role-based UI:
  - Registered users: profile + **My bookings**.
  - Admins: `/dashboard` with rooms, bookings table, and analytics charts.

### Server (Node / Express API)

Folder: `HotelTemplater_Server`  
More details: see the server README at `HotelTemplater_Server/README.md` and the GitHub folder at [HotelTemplater_Server](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Server).

Key points:

- Node.js + Express API with JWT authentication and roles (admin / user).
- MongoDB + Mongoose models for users, room types, inventory and bookings.
- Stripe integration for creating and confirming payments.
- Seed scripts to populate demo data (room types, availability, bookings, demo users).

### Demo videos

The `HotelTemplater_Client/public/images/demos` folder contains short demo videos that showcase how the app works:

#### Overall usage

`HotelTemplater_Client/public/images/demos/UsageExample.mp4` – walkthrough of the main user journey (browsing, searching, booking and general navigation).

<p align="center">
  <video src="HotelTemplater_Client/public/images/demos/UsageExample.mp4" controls width="640"></video>
</p>

#### Availability showcase (logged‑in user)

`HotelTemplater_Client/public/images/demos/UsageAvailabilityCalendar.mp4` – demonstrates the availability calendar, including maintenance days and selection rules.

<p align="center">
  <video src="HotelTemplater_Client/public/images/demos/UsageAvailabilityCalendar.mp4" controls width="640"></video>
</p>

#### Payment flow (Stripe, logged‑in user)

`HotelTemplater_Client/public/images/demos/UsagePayment.mp4` – shows the booking details step and the Stripe test payment flow.

<p align="center">
  <video src="HotelTemplater_Client/public/images/demos/UsagePayment.mp4" controls width="640"></video>
</p>

#### My bookings (logged‑in user)

`HotelTemplater_Client/public/images/demos/UsageYourBookings.mp4` – shows a registered user viewing their own bookings from the profile area.

<p align="center">
  <video src="HotelTemplater_Client/public/images/demos/UsageYourBookings.mp4" controls width="640"></video>
</p>

#### Admin dashboard (admin user)

`HotelTemplater_Client/public/images/demos/UsageDashboard.mp4` – shows an admin logging in and using the dashboard (rooms management, bookings list, charts).

<p align="center">
  <video src="HotelTemplater_Client/public/images/demos/UsageDashboard.mp4" controls width="640"></video>
</p>

## TODO (global)

- Review and consolidate the TODO sections in the **client** and **server** READMEs, then reflect the remaining work here.
- Refactor code where necessary (naming, structure, duplication, and legacy components).
