## Hotel Templater – Full Project

Hotel Templater is a small **hotel / B&B / rental property booking system**. It lets you:

- Manage rooms and availability through an admin dashboard.
- Offer a public booking flow with a real availability calendar.
- Take payments in **Stripe test mode**.

The project is split into two apps that you can deploy together or separately.
- [HotelTemplater_Client](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Client)
- [HotelTemplater_Server](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Server)

<p align="center">
  <img src="HotelTemplater_Client/public/images/HotelTemplater.png" alt="Hotel Templater screenshot" width="800" />
</p>

### 💻 Client (React frontend)

Folder: `HotelTemplater_Client`  
More details: see the client README at `HotelTemplater_Client/README.md` and the GitHub folder at [HotelTemplater_Client](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Client).

Key points:

- React SPA with public pages (home, rooms, services, contact).
- Availability calendar backed by the API (room types + inventory).
- Booking flow with a booking details/invoice step and Stripe Checkout (test).
- Role-based UI:
  - Registered users: profile + **My bookings**.
  - Admins: `/dashboard` with rooms, bookings table, and analytics charts.

### 🛠️ Server (Node / Express API)

Folder: `HotelTemplater_Server`  
More details: see the server README at `HotelTemplater_Server/README.md` and the GitHub folder at [HotelTemplater_Server](https://github.com/AitorSantaeugenia/Hotel-Templater-v1.0.0/tree/master/HotelTemplater_Server).

Key points:

- Node.js + Express API with JWT authentication and roles (admin / user).
- MongoDB + Mongoose models for users, room types, inventory and bookings.
- Stripe integration for creating and confirming payments.
- Seed scripts to populate demo data (room types, availability, bookings, demo users).

### Demo videos

The `HotelTemplater_Client/public/images/demos` folder contains short demo videos that showcase how the app works:

#### 🎬 Overall usage

Walkthrough of the main user journey (browsing, searching, booking and general navigation).

![Overall usage demo](https://i.imgur.com/bm2NiR5.gif)

#### 📅 Availability showcase (logged‑in user)

Demonstrates the availability calendar, including maintenance days and selection rules.

![Availability calendar demo](https://i.imgur.com/Tg4daf7.gif)

#### 💳 Payment flow (Stripe, logged‑in user)

Shows the booking details step and the Stripe test payment flow.

![Payment flow demo](https://i.imgur.com/FGrkPAn.gif)

#### 📖 My bookings (logged‑in user)

Shows a registered user viewing their own bookings from the profile area.

![My bookings demo](https://i.imgur.com/dOwtXoh.gif)

#### 📊 Admin dashboard (admin user)

Shows an admin logging in and using the dashboard (rooms management, bookings list, charts).

![Admin dashboard demo](https://i.imgur.com/pqsFWui.gif)

## TODO (global)

- Review and consolidate the TODO sections in the **client** and **server** READMEs, then reflect the remaining work here.
- Refactor code where necessary (naming, structure, duplication, and legacy components).
