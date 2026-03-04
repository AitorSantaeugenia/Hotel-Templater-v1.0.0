const express = require('express');
const router = express.Router();
const RoomInventory = require('../models/RoomInventory.model');
const Room = require('../models/Room.model');
const { isAuthenticated } = require('../middleware/jwt.middleware');
const Booking = require('../models/Booking.model');
const RoomType = require('../models/RoomType.model');
const { startOfMonth, endOfMonth, addMonths } = require('date-fns');

// Validation middleware
const validateInventoryUpdate = (req, res, next) => {
    const { totalQuantity, availableQuantity, status } = req.body;

    // Validate quantities
    if (typeof totalQuantity !== 'number' || totalQuantity < 0) {
        return res.status(400).json({ message: 'Total quantity must be a non-negative number' });
    }

    if (typeof availableQuantity !== 'number' || availableQuantity < 0) {
        return res.status(400).json({ message: 'Available quantity must be a non-negative number' });
    }

    if (availableQuantity > totalQuantity) {
        return res.status(400).json({ message: 'Available quantity cannot be greater than total quantity' });
    }

    // Validate status
    const validStatuses = ['available', 'maintenance', 'reserved', 'booked'];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: 'Invalid status value' });
    }

    next();
};

const validateAvailabilityCheck = (req, res, next) => {
    const { roomTypeId, checkIn, checkOut, numberOfRooms } = req.body;

    // Validate required fields
    if (!roomTypeId || !checkIn || !checkOut || !numberOfRooms) {
        return res.status(400).json({ message: 'Missing required fields' });
    }

    // Validate dates
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
        return res.status(400).json({ message: 'Invalid date format' });
    }

    if (checkOutDate <= checkInDate) {
        return res.status(400).json({ message: 'Check-out date must be after check-in date' });
    }

    // Validate number of rooms
    if (numberOfRooms < 1 || numberOfRooms > 10) {
        return res.status(400).json({ message: 'Number of rooms must be between 1 and 10' });
    }

    next();
};

// Get all room inventory
router.get('/', async (req, res) => {
    try {
        const inventory = await RoomInventory.find()
            .populate('roomId', 'name type basePrice')
            .sort({ roomId: 1 });
        res.json(inventory);
    } catch (error) {
        console.error('Error getting inventory:', error);
        res.status(500).json({ message: 'Error getting inventory' });
    }
});

// Get inventory for a specific room type
router.get('/:roomId', async (req, res) => {
    try {
        const inventory = await RoomInventory.findOne({ roomId: req.params.roomId })
            .populate('roomId', 'name type basePrice');
        if (!inventory) {
            return res.status(404).json({ message: 'Room inventory not found' });
        }
        res.json(inventory);
    } catch (error) {
        console.error('Error getting room inventory:', error);
        res.status(500).json({ message: 'Error getting room inventory' });
    }
});

// Update room inventory (protected route)
router.put('/:roomId', isAuthenticated, validateInventoryUpdate, async (req, res, next) => {
    try {
        // Validate roomId format
        if (!req.params.roomId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ message: 'Invalid room ID format' });
        }

        const { totalQuantity, availableQuantity, status, notes } = req.body;

        const inventory = await RoomInventory.findOneAndUpdate(
            { roomId: req.params.roomId },
            { totalQuantity, availableQuantity, status, notes },
            { new: true }
        ).populate('roomId', 'name type basePrice');

        if (!inventory) {
            return res.status(404).json({ message: 'Room inventory not found' });
        }

        res.json(inventory);
    } catch (error) {
        next(error);
    }
});

// Check availability for a specific room type and dates
router.post('/check-availability', validateAvailabilityCheck, async (req, res, next) => {
    try {
        const { roomTypeId, checkIn, checkOut, numberOfRooms } = req.body;

        // Get all inventory records between check-in and check-out
        const inventoryRecords = await RoomInventory.find({
            roomId: roomTypeId,
            date: {
                $gte: new Date(checkIn),
                $lt: new Date(checkOut)
            }
        });

        // Check if there are enough rooms available for all dates
        const available = inventoryRecords.every(record => record.availableQuantity >= numberOfRooms);

        res.json({
            available,
            message: available ? 'Rooms available' : 'No rooms available for selected dates'
        });
    } catch (error) {
        next(error);
    }
});

// Check availability for a specific date range
router.post('/check-availability-range', async (req, res, next) => {
    try {
        const { roomTypeId, startDate, endDate, numberOfRooms } = req.body;

        // Get all inventory records for the date range
        const inventoryRecords = await RoomInventory.find({
            roomId: roomTypeId,
            date: {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            }
        });

        // Create an availability map: each date has { status, available }
        const availability = {};
        const currentDate = new Date(startDate);
        currentDate.setHours(0, 0, 0, 0);
        const lastDate = new Date(endDate);
        lastDate.setHours(0, 0, 0, 0);

        while (currentDate <= lastDate) {
            const dateStr = currentDate.toISOString().split('T')[0];
            const record = inventoryRecords.find(r =>
                r.date.toISOString().split('T')[0] === dateStr
            );
            const n = numberOfRooms || 1;
            if (!record) {
                availability[dateStr] = { status: 'available', available: true };
            } else {
                const canBook = record.availableQuantity >= n && record.status === 'available';
                availability[dateStr] = {
                    status: record.status || (canBook ? 'available' : 'booked'),
                    available: canBook
                };
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }

        res.json({ availability });
    } catch (error) {
        next(error);
    }
});

// Get available dates for a specific room type
router.get('/available-dates', async (req, res) => {
    try {
        const { roomId } = req.query;
        console.log('Received roomId:', roomId);

        // Validate roomId
        if (!roomId) {
            return res.status(400).json({ message: 'Room ID is required' });
        }

        // First, verify the room type exists
        const roomType = await RoomType.findById(roomId);
        if (!roomType) {
            console.log('Room type not found:', roomId);
            return res.status(404).json({ message: 'Room type not found' });
        }

        console.log('Found room type:', roomType);

        // Get current date and 6 months from now
        const startDate = new Date();
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 6);
        endDate.setHours(23, 59, 59, 999);

        console.log('Date range:', {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString()
        });

        // Try to find any inventory records for this room
        const testInventory = await RoomInventory.findOne({ roomId });
        console.log('Test inventory record:', testInventory);

        // If no inventory exists, create a single test record
        if (!testInventory) {
            console.log('No inventory found, creating test record');
            try {
                const testRecord = new RoomInventory({
                    roomId: roomId,
                    date: startDate,
                    totalQuantity: 5,
                    availableQuantity: 5,
                    status: 'available'
                });
                await testRecord.save();
                console.log('Test record created successfully');
            } catch (error) {
                console.error('Error creating test record:', error);
                throw error;
            }
        }

        // Return the date range
        res.json({
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString()
        });
    } catch (error) {
        console.error('Error in available-dates:', error);
        console.error('Error stack:', error.stack);
        console.error('Error details:', {
            name: error.name,
            message: error.message,
            code: error.code,
            keyPattern: error.keyPattern,
            keyValue: error.keyValue
        });
        res.status(500).json({ 
            message: 'Error fetching available dates', 
            error: error.message,
            details: process.env.NODE_ENV === 'development' ? {
                name: error.name,
                code: error.code,
                keyPattern: error.keyPattern,
                keyValue: error.keyValue
            } : undefined
        });
    }
});

// Initialize room inventory for all room types
router.post('/initialize-inventory', isAuthenticated, async (req, res) => {
    try {
        // Get all room types
        const roomTypes = await RoomType.find();
        
        // Get current date and 6 months from now
        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 6);

        // Create inventory records for each room type
        const inventoryRecords = [];
        for (const roomType of roomTypes) {
            const currentDate = new Date(startDate);
            while (currentDate <= endDate) {
                inventoryRecords.push({
                    roomId: roomType._id,
                    date: new Date(currentDate),
                    totalQuantity: 5,
                    availableQuantity: 5,
                    status: 'available'
                });
                currentDate.setDate(currentDate.getDate() + 1);
            }
        }

        // Insert all records
        await RoomInventory.insertMany(inventoryRecords);

        res.json({ 
            message: 'Room inventory initialized successfully',
            recordsCreated: inventoryRecords.length
        });
    } catch (error) {
        console.error('Error initializing inventory:', error);
        res.status(500).json({ 
            message: 'Error initializing room inventory',
            error: error.message 
        });
    }
});

module.exports = router; 