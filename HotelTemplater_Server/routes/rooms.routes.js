const express = require('express');
const { RoomType, RoomInventory, RoomBooking } = require('../models');
const { isAuthenticated } = require('../middleware/jwt.middleware');
const Room = require('../models/Room.model');

const router = express.Router();

// Función auxiliar para generar el inventario
async function generateInventory(roomTypeId, quantity) {
	try {
		const startDate = new Date();
		const endDate = new Date();
		endDate.setMonth(endDate.getMonth() + 6); // 6 meses hacia adelante

		// Crear un solo registro de inventario inicial
		const initialInventory = new RoomInventory({
			roomId: roomTypeId,
			date: startDate,
			totalQuantity: quantity,
			availableQuantity: quantity,
			status: 'available'
		});

		await initialInventory.save();
		console.log('Initial inventory record created successfully');

		return true;
	} catch (error) {
		console.error('Error generating inventory:', error);
		throw error;
	}
}

//  GET /paginas/habitaciones -  Retrieves all the room types
router.get('/paginas/habitaciones', (req, res, next) => {
	RoomType.find()
		.then((roomTypes) => {
			res.json(roomTypes);
		})
		.catch((err) => res.json(err));
});

//  POST /paginas/habitaciones - Create a room type
router.post('/paginas/habitaciones', isAuthenticated, (req, res, next) => {
	RoomType.create(req.body)
		.then((response) => res.json(response))
		.catch((err) => res.json(err));
});

// DELETE /paginas/habitaciones/:id - Delete a room type
router.delete('/paginas/habitaciones/:id', isAuthenticated, (req, res, next) => {
	const { id } = req.params;
	RoomType.findByIdAndRemove(id)
		.then(() => res.json({ message: `Room type removed successfully.` }))
		.catch((error) => res.json(error));
});

// Get all room types for dashboard
router.get('/dashboard/rooms', isAuthenticated, async (req, res) => {
	try {
		const roomTypes = await RoomType.find();
		res.json(roomTypes);
	} catch (error) {
		console.error('Error fetching room types:', error);
		res.status(500).json({ message: 'Error fetching room types' });
	}
});

// Create a new room type
router.post('/dashboard/rooms', isAuthenticated, async (req, res) => {
	try {
		const newRoomType = new RoomType(req.body);
		const savedRoomType = await newRoomType.save();
		res.status(201).json(savedRoomType);
	} catch (error) {
		console.error('Error creating room type:', error);
		res.status(500).json({ message: 'Error creating room type', error: error.message });
	}
});

// Get a single room type by ID
router.get('/dashboard/rooms/:id', isAuthenticated, async (req, res) => {
	try {
		const roomType = await RoomType.findById(req.params.id);
		if (!roomType) {
			return res.status(404).json({ message: 'Room type not found' });
		}
		res.json(roomType);
	} catch (error) {
		console.error('Error fetching room type:', error);
		res.status(500).json({ message: 'Error fetching room type' });
	}
});

// Update a room type
router.put('/dashboard/rooms/:id', isAuthenticated, async (req, res) => {
	try {
		const updatedRoomType = await RoomType.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true, runValidators: true }
		);
		if (!updatedRoomType) {
			return res.status(404).json({ message: 'Room type not found' });
		}
		res.json(updatedRoomType);
	} catch (error) {
		console.error('Error updating room type:', error);
		res.status(500).json({ message: 'Error updating room type' });
	}
});

// Delete a room type
router.delete('/dashboard/rooms/:id', isAuthenticated, async (req, res) => {
	try {
		const deletedRoomType = await RoomType.findByIdAndDelete(req.params.id);
		if (!deletedRoomType) {
			return res.status(404).json({ message: 'Room type not found' });
		}
		res.json({ message: 'Room type deleted successfully' });
	} catch (error) {
		console.error('Error deleting room type:', error);
		res.status(500).json({ message: 'Error deleting room type' });
	}
});

// Delete all room types
router.delete('/dashboard/rooms/all', isAuthenticated, async (req, res) => {
	try {
		await RoomType.deleteMany({});
		res.json({ message: 'All room types deleted successfully' });
	} catch (error) {
		res.status(500).json({ message: error.message });
	}
});

// Get all rooms
router.get('/', isAuthenticated, async (req, res) => {
	try {
		const rooms = await Room.find();
		res.json(rooms);
	} catch (error) {
		console.error('Error fetching rooms:', error);
		res.status(500).json({ message: 'Error fetching rooms' });
	}
});

// Get a single room by ID
router.get('/:id', isAuthenticated, async (req, res) => {
	try {
		const room = await Room.findById(req.params.id);
		if (!room) {
			return res.status(404).json({ message: 'Room not found' });
		}
		res.json(room);
	} catch (error) {
		console.error('Error fetching room:', error);
		res.status(500).json({ message: 'Error fetching room' });
	}
});

// Create a new room
router.post('/', isAuthenticated, async (req, res) => {
	try {
		const { roomNumber } = req.body;
		
		// Check if room number already exists
		const existingRoom = await Room.findOne({ roomNumber });
		if (existingRoom) {
			return res.status(400).json({ 
				message: `Room number ${roomNumber} already exists on floor ${existingRoom.floor}` 
			});
		}

		const room = new Room(req.body);
		await room.save();
		res.status(201).json(room);
	} catch (error) {
		console.error('Error creating room:', error);
		res.status(500).json({ message: 'Error creating room' });
	}
});

// Update a room
router.put('/:id', isAuthenticated, async (req, res) => {
	try {
		const { roomNumber } = req.body;
		
		// Check if room number already exists (excluding current room)
		const existingRoom = await Room.findOne({ 
			roomNumber,
			_id: { $ne: req.params.id }
		});
		
		if (existingRoom) {
			return res.status(400).json({ 
				message: `Room number ${roomNumber} already exists on floor ${existingRoom.floor}` 
			});
		}

		const room = await Room.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true }
		);
		
		if (!room) {
			return res.status(404).json({ message: 'Room not found' });
		}
		
		res.json(room);
	} catch (error) {
		console.error('Error updating room:', error);
		res.status(500).json({ message: 'Error updating room' });
	}
});

// Delete a room
router.delete('/:id', isAuthenticated, async (req, res) => {
	try {
		const room = await Room.findByIdAndDelete(req.params.id);
		if (!room) {
			return res.status(404).json({ message: 'Room not found' });
		}
		res.json({ message: 'Room deleted successfully' });
	} catch (error) {
		console.error('Error deleting room:', error);
		res.status(500).json({ message: 'Error deleting room' });
	}
});

// Check if room number exists
router.get('/check/:roomNumber', isAuthenticated, async (req, res) => {
	try {
		const { roomNumber } = req.params;
		const room = await Room.findOne({ roomNumber });
		
		if (room) {
			return res.status(200).json({ 
				exists: true,
				floor: room.floor
			});
		}
		
		res.status(200).json({ exists: false });
	} catch (error) {
		console.error('Error checking room number:', error);
		res.status(500).json({ message: 'Error checking room number' });
	}
});

// Check if room number exists
router.get('/dashboard/rooms/check/:roomNumber', isAuthenticated, async (req, res) => {
	try {
		const { roomNumber } = req.params;
		const room = await Room.findOne({ roomNumber });
		
		if (room) {
			return res.status(200).json({ 
				exists: true,
				floor: room.floor
			});
		}
		
		res.status(200).json({ exists: false });
	} catch (error) {
		console.error('Error checking room number:', error);
		res.status(500).json({ message: 'Error checking room number' });
	}
});

module.exports = router;

