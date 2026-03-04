const express = require('express');
const router = express.Router();
const { startOfMonth, endOfMonth, addMonths } = require('date-fns');
const { RoomInventory, RoomType } = require('../models');
const Booking = require('../models/Booking.model');

// Get available dates range
router.get('/available-dates', async (req, res) => {
    try {
        const { roomTypeId } = req.query;

        // Validate roomTypeId format
        if (!roomTypeId || !roomTypeId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ message: 'Invalid room type ID format' });
        }

        // Verify room type exists
        const roomType = await RoomType.findById(roomTypeId);
        if (!roomType) {
            return res.status(404).json({ message: 'Room type not found' });
        }

        const startDate = startOfMonth(new Date());
        const endDate = endOfMonth(addMonths(startDate, 6));

        res.json({
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString()
        });
    } catch (error) {
        console.error('Error getting available dates:', error);
        res.status(500).json({ message: 'Error getting available dates' });
    }
});

// Check availability for a date range
router.post('/check-availability-range', async (req, res) => {
    try {
        const roomId = req.body.roomId || req.body.roomTypeId;
        const { startDate, endDate } = req.body;

        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Missing required parameters (roomId/roomTypeId, startDate, endDate)' });
        }

        const room = await RoomType.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        console.log('Checking availability for room:', room.name);
        console.log('Date range:', start.toISOString(), 'to', end.toISOString());

        // Get inventory records
        const inventory = await RoomInventory.find({
            roomId,
            date: { $gte: start, $lte: end }
        }).sort({ date: 1 });

        console.log('Found inventory records:', inventory.length);

        // Overlapping bookings from main Booking model
        const overlappingBookings = await Booking.find({
            roomTypeId: roomId,
            status: { $ne: 'cancelled' },
            checkIn: { $lt: end },
            checkOut: { $gt: start }
        }).lean();

        console.log('Found bookings:', overlappingBookings.length);

        const availabilityMap = {};
        const dates = [];

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
            const dateStr = d.toISOString().split('T')[0];
            dates.push(dateStr);
            
            const inventoryForDate = inventory.find(item => 
                item.date.toISOString().split('T')[0] === dateStr
            );

            const hasBooking = overlappingBookings.some(booking => {
                const checkIn = booking.checkIn ? new Date(booking.checkIn) : null;
                const checkOut = booking.checkOut ? new Date(booking.checkOut) : null;
                if (!checkIn || !checkOut) return false;
                return d >= checkIn && d < checkOut;
            });

            if (hasBooking) {
                availabilityMap[dateStr] = {
                    available: false,
                    status: 'booked',
                    availableRooms: 0
                };
            } else if (inventoryForDate) {
                availabilityMap[dateStr] = {
                    available: inventoryForDate.status === 'available',
                    status: inventoryForDate.status,
                    availableRooms: inventoryForDate.status === 'available' ? 1 : 0
                };
            } else {
                // If no inventory record exists, create one with default values
                const newInventory = await RoomInventory.create({
                    roomId,
                    date: new Date(d),
                    status: 'available'
                });

                availabilityMap[dateStr] = {
                    available: true,
                    status: 'available',
                    availableRooms: 1
                };
            }
        }

        console.log('Availability map sample:', Object.entries(availabilityMap).slice(0, 5));
        console.log('Total dates:', dates.length);

        res.json({
            availability: availabilityMap,
            dates,
            totalRooms: 1 // Since we're dealing with individual rooms
        });
    } catch (error) {
        console.error('Error checking availability:', error);
        res.status(500).json({ message: 'Error checking availability' });
    }
});

// Update room status (persists status for availability calendar)
router.put('/update-room-status', async (req, res) => {
    try {
        const roomId = req.body.roomId || req.body.roomTypeId;
        const { date, status } = req.body;

        if (!roomId || !date || !status) {
            return res.status(400).json({ message: 'Missing required parameters (roomId/roomTypeId, date, status)' });
        }

        if (!['available', 'maintenance', 'reserved', 'booked'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const dateOnly = new Date(date);
        dateOnly.setHours(0, 0, 0, 0);

        const inventory = await RoomInventory.findOneAndUpdate(
            { roomId, date: dateOnly },
            {
                roomId,
                date: dateOnly,
                status,
                availableQuantity: status === 'available' ? 1 : 0,
                totalQuantity: 5
            },
            { new: true, upsert: true }
        );

        res.json(inventory);
    } catch (error) {
        console.error('Error updating room status:', error);
        res.status(500).json({ message: 'Error updating room status' });
    }
});

module.exports = router; 