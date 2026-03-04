const mongoose = require('mongoose');
const Room = require('../models/Room.model');
const RoomInventory = require('../models/RoomInventory.model');
const Booking = require('../models/Booking.model');

const API_URL = process.env.REACT_APP_API_URL || 'mongodb://localhost:27017/hotel-templater';

async function migrateBookingSystem() {
    try {
        // Connect to MongoDB
        await mongoose.connect(API_URL);
        console.log('Connected to MongoDB');

        // Step 1: Get all unique room types
        const roomTypes = await Room.distinct('type');
        console.log('Found room types:', roomTypes);

        // Step 2: Create room inventory for each room type
        for (const roomType of roomTypes) {
            // Get all rooms of this type
            const roomsOfType = await Room.find({ type: roomType });
            
            // Create inventory entry
            const inventory = new RoomInventory({
                roomTypeId: roomsOfType[0]._id, // Using first room's ID as reference
                totalQuantity: roomsOfType.length,
                availableQuantity: roomsOfType.filter(room => room.status === 'Available').length,
                status: 'active',
                notes: `Initial inventory for ${roomType} rooms`
            });

            await inventory.save();
            console.log(`Created inventory for ${roomType} rooms`);
        }

        // Step 3: Create indexes for new collections
        await Promise.all([
            RoomInventory.collection.createIndex({ roomTypeId: 1 }),
            RoomInventory.collection.createIndex({ status: 1 }),
            RoomInventory.collection.createIndex({ availableQuantity: 1 }),
            Booking.collection.createIndex({ roomTypeId: 1 }),
            Booking.collection.createIndex({ userId: 1 }),
            Booking.collection.createIndex({ status: 1 }),
            Booking.collection.createIndex({ checkIn: 1 }),
            Booking.collection.createIndex({ checkOut: 1 }),
            Booking.collection.createIndex({ paymentStatus: 1 })
        ]);
        console.log('Created indexes for new collections');

        // Step 4: Verify migration
        const inventoryCount = await RoomInventory.countDocuments();
        console.log(`Total room inventory entries: ${inventoryCount}`);

        // Step 5: Print summary
        console.log('\nMigration Summary:');
        console.log('------------------');
        console.log(`Room Types Processed: ${roomTypes.length}`);
        console.log(`Inventory Entries Created: ${inventoryCount}`);
        console.log('Indexes Created:');
        console.log('- RoomInventory: roomTypeId, status, availableQuantity');
        console.log('- Booking: roomTypeId, userId, status, checkIn, checkOut, paymentStatus');

        console.log('\nMigration completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
}

// Run migration
migrateBookingSystem(); 