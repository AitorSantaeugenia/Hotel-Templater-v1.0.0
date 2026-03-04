/**
 * Public inventory routes - no auth required (for guest availability search).
 * Mount under /api/inventory before the protected inventory routes.
 */
const express = require('express');
const router = express.Router();
const { startOfMonth, endOfMonth, addMonths } = require('date-fns');
const { RoomInventory, RoomType } = require('../models');
const Booking = require('../models/Booking.model');

router.get('/available-dates', async (req, res) => {
    try {
        const { roomTypeId } = req.query;
        if (!roomTypeId || !roomTypeId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ message: 'Invalid room type ID format' });
        }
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

router.post('/check-availability-range', async (req, res) => {
    try {
        const roomId = req.body.roomId || req.body.roomTypeId;
        const { startDate, endDate } = req.body;
        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Missing required parameters (roomId/roomTypeId, startDate, endDate)' });
        }
        const room = await RoomType.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Room type not found' });
        }
        const start = new Date(startDate);
        const end = new Date(endDate);
        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return res.status(400).json({ message: 'Invalid startDate or endDate' });
        }
        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        const inventory = await RoomInventory.find({
            roomId,
            date: { $gte: start, $lte: end }
        }).sort({ date: 1 });

        // Overlapping bookings from main Booking model (roomTypeId = roomId here)
        let overlappingBookings = [];
        try {
            overlappingBookings = await Booking.find({
                roomTypeId: roomId,
                status: { $ne: 'cancelled' },
                checkIn: { $lt: end },
                checkOut: { $gt: start }
            }).lean();
        } catch (err) {
            console.error('Booking.find error (non-fatal):', err.message);
        }

        function toDateStr(date) {
            const y = date.getFullYear();
            const m = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${y}-${m}-${day}`;
        }

        const availabilityMap = {};
        const dates = [];
        const oneDay = 24 * 60 * 60 * 1000;
        for (let t = start.getTime(); t <= end.getTime(); t += oneDay) {
            const d = new Date(t);
            const dateStr = toDateStr(d);
            dates.push(dateStr);
            const inventoryForDate = inventory.find(item => {
                if (!item.date) return false;
                return toDateStr(new Date(item.date)) === dateStr;
            });
            let hasBooking = false;
            for (const booking of overlappingBookings) {
                const checkIn = booking.checkIn ? new Date(booking.checkIn) : null;
                const checkOut = booking.checkOut ? new Date(booking.checkOut) : null;
                if (!checkIn || !checkOut || isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) continue;
                const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate());
                const checkInNorm = new Date(checkIn.getFullYear(), checkIn.getMonth(), checkIn.getDate());
                const checkOutNorm = new Date(checkOut.getFullYear(), checkOut.getMonth(), checkOut.getDate());
                if (dayStart >= checkInNorm && dayStart < checkOutNorm) {
                    hasBooking = true;
                    break;
                }
            }
            if (hasBooking) {
                availabilityMap[dateStr] = {
                    available: false,
                    status: 'booked',
                    availableRooms: 0
                };
            } else if (inventoryForDate) {
                const status = inventoryForDate.status || 'available';
                availabilityMap[dateStr] = {
                    available: status === 'available',
                    status,
                    availableRooms: status === 'available' ? 1 : 0
                };
            } else {
                const dateOnly = new Date(d.getFullYear(), d.getMonth(), d.getDate());
                try {
                    await RoomInventory.findOneAndUpdate(
                        { roomId, date: dateOnly },
                        {
                            roomId,
                            date: dateOnly,
                            totalQuantity: 5,
                            availableQuantity: 1,
                            status: 'available'
                        },
                        { upsert: true, new: true, runValidators: true }
                    );
                } catch (upsertErr) {
                    console.error('RoomInventory upsert error for', dateStr, upsertErr.message);
                }
                availabilityMap[dateStr] = {
                    available: true,
                    status: 'available',
                    availableRooms: 1
                };
            }
        }
        res.json({
            availability: availabilityMap,
            dates,
            totalRooms: 1
        });
    } catch (error) {
        console.error('Error checking availability:', error.message, error.stack);
        res.status(500).json({
            message: 'Error checking availability',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

module.exports = router;
