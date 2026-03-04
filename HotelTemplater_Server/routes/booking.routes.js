const express = require('express');
const router = express.Router();
const { RoomBooking } = require('../server');
const { isAuthenticated } = require('../middleware/jwt.middleware');

// Get all bookings (with optional filters)
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const { startDate, endDate, roomType } = req.query;
        let query = {};

        if (startDate && endDate) {
            query.checkIn = { $gte: new Date(startDate) };
            query.checkOut = { $lte: new Date(endDate) };
        }

        if (roomType) {
            query.roomType = roomType;
        }

        const bookings = await RoomBooking.find(query);
        res.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ message: 'Error al obtener las reservas' });
    }
});

// Create a new booking
router.post('/', isAuthenticated, async (req, res) => {
    try {
        const { roomType, checkIn, checkOut, guests, totalPrice } = req.body;
        
        const booking = new RoomBooking({
            roomType,
            checkIn,
            checkOut,
            guests,
            totalPrice,
            user: req.payload._id
        });

        await booking.save();
        res.status(201).json(booking);
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ message: 'Error al crear la reserva' });
    }
});

module.exports = router; 