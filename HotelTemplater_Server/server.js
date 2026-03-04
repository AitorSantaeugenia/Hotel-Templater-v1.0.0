const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const config = require('./config/config');
const { isAuthenticated } = require('./middleware/jwt.middleware');

// Cargar modelos
const { RoomType, RoomInventory, RoomBooking } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Rutas
const authRoutes = require('./routes/auth.routes');
const roomTypeRoutes = require('./routes/roomType.routes');
const inventoryRoutes = require('./routes/inventory.routes');
const inventoryPublicRoutes = require('./routes/inventoryPublic.routes');
const bookingRoutes = require('./routes/bookings.routes');
const hotelRoutes = require('./routes/hotel.routes');
const habitacionesRoutes = require('./routes/habitaciones.routes');
const contactoRoutes = require('./routes/contacto.routes');
const uploadRoutes = require('./routes/upload.routes');
const userRoutes = require('./routes/user.routes');
const roomsRoutes = require('./routes/rooms.routes');

// Rutas públicas
app.use('/api/paginas/hotel', hotelRoutes);
app.use('/api/paginas/habitaciones', habitacionesRoutes);
app.use('/api/paginas/contacto', contactoRoutes);
app.use('/api/room-types', roomTypeRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/auth', authRoutes);
// Availability check for guests (no auth)
app.use('/api/inventory', inventoryPublicRoutes);

// Rutas protegidas
app.use('/api/inventory', isAuthenticated, inventoryRoutes);
app.use('/api/bookings', isAuthenticated, bookingRoutes);
app.use('/api/users', isAuthenticated, userRoutes);
app.use('/api', isAuthenticated, roomsRoutes);

// Manejador de errores
app.use((err, req, res, next) => {
	console.error(err.stack);
	
	if (err.name === 'UnauthorizedError') {
		return res.status(401).json({ 
			message: 'Token inválido o expirado',
			error: err.message 
		});
	}
	
	res.status(500).json({ 
		message: 'Error interno del servidor',
		error: err.message 
	});
});

// Conexión a MongoDB
mongoose.connect(config.MONGODB_URI, {
	useNewUrlParser: true,
	useUnifiedTopology: true,
	useCreateIndex: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => {
	console.error('MongoDB connection error:', err);
	process.exit(1);
});

// Iniciar servidor
app.listen(config.PORT, () => {
	console.log(`Server is running on port ${config.PORT}`);
});
