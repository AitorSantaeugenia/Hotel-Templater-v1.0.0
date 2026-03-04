const mongoose = require('mongoose');
const RoomInventory = require('../models/roomInventory.model');
const { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval } = require('date-fns');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/hotel-templater', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Real room IDs from your database
const roomIds = [
    '67e1964cf9a034413cb8cbaa', // Standard
    '67e1964cf9a034413cb8cbab', // Deluxe
    '67e1964cf9a034413cb8cbac', // Suite
    '67e1964cf9a034413cb8cbad'  // Presidential
];

const getRoomQuantities = (roomId) => {
    // Asumiendo que el primer ID es Standard, segundo Deluxe, etc.
    switch (roomId) {
        case '67e1964cf9a034413cb8cbaa': return { total: 10, default: 10 }; // Standard
        case '67e1964cf9a034413cb8cbab': return { total: 5, default: 5 };   // Deluxe
        case '67e1964cf9a034413cb8cbac': return { total: 3, default: 3 };   // Suite
        case '67e1964cf9a034413cb8cbad': return { total: 1, default: 1 };   // Presidential
        default: return { total: 5, default: 5 };
    }
};

const generateAvailability = (date, quantities) => {
    // November is completely unavailable
    if (date.getMonth() === 10) {
        return {
            totalQuantity: quantities.total,
            availableQuantity: 0,
            status: 'booked'
        };
    }

    // 20% chance of being fully booked
    if (Math.random() < 0.2) {
        return {
            totalQuantity: quantities.total,
            availableQuantity: 0,
            status: 'booked'
        };
    }

    // 10% chance of being partially booked
    if (Math.random() < 0.1) {
        const available = Math.floor(quantities.total / 2);
        return {
            totalQuantity: quantities.total,
            availableQuantity: available,
            status: available === 0 ? 'booked' : 'available'
        };
    }

    // Default: fully available
    return {
        totalQuantity: quantities.total,
        availableQuantity: quantities.total,
        status: 'available'
    };
};

const seedRoomInventories = async () => {
    try {
        // Clear existing inventories
        await RoomInventory.deleteMany({});
        console.log('Cleared existing room inventories');

        const startDate = new Date();
        const endDate = new Date();
        endDate.setMonth(endDate.getMonth() + 3); // 3 months from now

        for (const roomId of roomIds) {
            console.log(`Seeding inventory for room ${roomId}`);
            const dates = eachDayOfInterval({ start: startDate, end: endDate });
            const quantities = getRoomQuantities(roomId);
            
            for (const date of dates) {
                const availability = generateAvailability(date, quantities);
                
                const inventory = new RoomInventory({
                    roomId,
                    totalQuantity: availability.totalQuantity,
                    availableQuantity: availability.availableQuantity,
                    status: availability.status,
                    date: date
                });

                await inventory.save();
            }
        }

        console.log('Successfully seeded room inventories');
    } catch (error) {
        console.error('Error seeding room inventories:', error);
    } finally {
        mongoose.disconnect();
    }
};

seedRoomInventories(); 