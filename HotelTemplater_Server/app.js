require('dotenv/config');
require('./db/index.js');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const { isAuthenticated } = require('./middleware/jwt.middleware.js');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Connected to MongoDB');
  
  // Verificar que el modelo RoomType esté registrado
  try {
    const RoomType = require('./models/RoomType.model.js');
    console.log('RoomType model loaded successfully');
  } catch (error) {
    console.error('Error loading RoomType model:', error);
  }
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});

require('./config/index.js')(app);

// Auth routes (no authentication required)
const authRouter = require('./routes/auth.routes.js');
app.use('/api/auth', authRouter);

// Upload route (no authentication required)
const uploadRouter = require('./routes/index');
app.use('/api', uploadRouter);

// Public routes (no authentication required)
const roomsPageRouter = require('./routes/roomspage.routes.js');
app.use('/api/paginas/habitaciones', roomsPageRouter);

const hotelPage = require('./routes/hotelpage.routes.js');
app.use('/api/paginas', hotelPage);

const restaurantePage = require('./routes/restaurantepage.routes.js');
app.use('/api/paginas', restaurantePage);

const tiendaPage = require('./routes/tiendapage.routes.js');
app.use('/api/paginas', tiendaPage);

const contactoPage = require('./routes/contactopage.routes.js');
app.use('/api/paginas', contactoPage);

// Public room types route
const roomTypes = require('./routes/roomTypes.js');
app.use('/api/room-types', roomTypes);

// Rooms routes (with their own authentication)
const rooms = require('./routes/rooms.routes.js');
app.use('/api', rooms);

const roomInventory = require('./routes/roomInventory.routes.js');
app.use('/api/inventory', roomInventory);

const bookingRoutes = require('./routes/booking.routes.js');
app.use('/api/bookings', bookingRoutes);

// Apply authentication middleware to all routes after this point
app.use(isAuthenticated);

// Protected routes (require authentication)
const usuarios = require('./routes/users.routes.js');
app.use('/api/users', usuarios);

const crearHotel = require('./routes/dashboard.routes.js');
app.use('/api/dashboard', crearHotel);

const userProfile = require('./routes/userprofile.routes.js');
app.use('/api/profile', userProfile);

// Admin routes (require authentication)
const crearTienda = require('./routes/tienda.routes.js');
app.use('/api/admin/tienda', crearTienda);

const crearRestaurante = require('./routes/restaurante.routes.js');
app.use('/api/admin/restaurante', crearRestaurante);

require('./error-handling/index.js')(app);

module.exports = app;
