/**
 * Seed room inventory with specific availability:
 * - 04/03/2026 to 07/03/2026: maintenance (yellow in calendar)
 * - 08/03/2026 to 12/03/2026: maintenance (yellow in calendar)
 * - Everything else in range: available
 */
require('dotenv').config();
const mongoose = require('mongoose');
const RoomType = require('../models/RoomType.model');
const RoomInventory = require('../models/RoomInventory.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db';

// Maintenance ranges (inclusive)
const MAINTENANCE_MARCH_1 = { start: '2026-03-04', end: '2026-03-07' };
const MAINTENANCE_MARCH_2 = { start: '2026-03-08', end: '2026-03-12' };

function dateStrToDate(str) {
    const d = new Date(str);
    d.setHours(0, 0, 0, 0);
    return d;
}

function getStatusForDate(dateStr) {
    const d = dateStrToDate(dateStr);
    const dStr = d.toISOString().split('T')[0];

    if (dStr >= MAINTENANCE_MARCH_1.start && dStr <= MAINTENANCE_MARCH_1.end) {
        return { status: 'maintenance', availableQuantity: 0 };
    }
    if (dStr >= MAINTENANCE_MARCH_2.start && dStr <= MAINTENANCE_MARCH_2.end) {
        return { status: 'maintenance', availableQuantity: 0 };
    }
    return { status: 'available', availableQuantity: 1 };
}

async function seedAvailability() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        const roomTypes = await RoomType.find();
        if (!roomTypes.length) {
            console.log('No room types found. Run room type seed first.');
            process.exit(1);
        }
        console.log(`Found ${roomTypes.length} room type(s)`);

        const startDate = dateStrToDate('2026-03-01');
        const endDate = dateStrToDate('2026-04-30');
        for (const roomType of roomTypes) {
            let current = new Date(startDate);
            while (current <= endDate) {
                const dateStr = current.toISOString().split('T')[0];
                const { status, availableQuantity } = getStatusForDate(dateStr);
                const dateOnly = new Date(current);
                dateOnly.setHours(0, 0, 0, 0);

                await RoomInventory.findOneAndUpdate(
                    { roomId: roomType._id, date: dateOnly },
                    {
                        roomId: roomType._id,
                        date: dateOnly,
                        totalQuantity: 5,
                        availableQuantity,
                        status
                    },
                    { upsert: true, new: true }
                );

                current.setDate(current.getDate() + 1);
            }
        }

        console.log('Availability seed done. Inventory set for', roomTypes.length, 'room type(s) from 2026-03-01 to 2026-04-30.');
        console.log('- 04/03/2026–07/03/2026: maintenance');
        console.log('- 08/03/2026–12/03/2026: maintenance');
        console.log('- Rest: available');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('Seed failed:', error);
        process.exit(1);
    }
}

seedAvailability();
