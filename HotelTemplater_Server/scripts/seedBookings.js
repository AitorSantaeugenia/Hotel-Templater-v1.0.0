require('dotenv').config();
const mongoose = require('mongoose');
const RoomType = require('../models/RoomType.model');
const RoomBooking = require('../models/RoomBooking.model');
const { addDays, subDays, startOfMonth, endOfMonth } = require('date-fns');

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/hotel-templater";

async function seedBookings() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        // Clear existing bookings
        await RoomBooking.deleteMany({});
        console.log('Cleared existing bookings');

        // Get all room types
        const roomTypes = await RoomType.find();
        if (!roomTypes.length) {
            console.log('No room types found. Please seed room types first.');
            return;
        }

        const today = new Date();
        const currentMonthStart = startOfMonth(today);
        const currentMonthEnd = endOfMonth(today);
        
        // Create bookings for each room type
        for (const roomType of roomTypes) {
            console.log(`Creating bookings for ${roomType.name}...`);
            
            if (roomType.name === 'Presidential Suite') {
                // Make Presidential Suite fully booked for March and April 2025
                const marchStart = new Date('2025-03-01');
                const aprilEnd = new Date('2025-04-30');
                
                // Create multiple bookings to ensure full coverage
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'John Executive',
                    guestEmail: 'john.exec@example.com',
                    numberOfGuests: 2,
                    totalPrice: 5000,
                    checkInDate: marchStart,
                    checkOutDate: new Date('2025-03-15'),
                    status: 'confirmed'
                });

                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Sarah Director',
                    guestEmail: 'sarah.dir@example.com',
                    numberOfGuests: 3,
                    totalPrice: 5000,
                    checkInDate: new Date('2025-03-15'),
                    checkOutDate: new Date('2025-03-31'),
                    status: 'confirmed'
                });

                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Michael CEO',
                    guestEmail: 'michael.ceo@example.com',
                    numberOfGuests: 2,
                    totalPrice: 5000,
                    checkInDate: new Date('2025-04-01'),
                    checkOutDate: new Date('2025-04-15'),
                    status: 'confirmed'
                });

                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Lisa President',
                    guestEmail: 'lisa.pres@example.com',
                    numberOfGuests: 4,
                    totalPrice: 5000,
                    checkInDate: new Date('2025-04-15'),
                    checkOutDate: aprilEnd,
                    status: 'confirmed'
                });

                // Add a booking for February to test partial availability
                const februaryStart = new Date('2025-02-01');
                const februaryEnd = new Date('2025-02-28');
                
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'David Chairman',
                    guestEmail: 'david.chair@example.com',
                    numberOfGuests: 2,
                    totalPrice: 5000,
                    checkInDate: februaryStart,
                    checkOutDate: februaryEnd,
                    status: 'confirmed'
                });

                // Add a new booking for September 2025
                const newBooking = await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'VIP Guest',
                    guestEmail: 'vip@example.com',
                    numberOfGuests: 2,
                    totalPrice: 5000,
                    checkInDate: new Date('2025-09-15'),
                    checkOutDate: new Date('2025-09-20'),
                    status: 'confirmed'
                });

                console.log('Created new booking:', newBooking);
            } else {
                // For other room types, create various booking scenarios
                
                // 1. Currently active booking
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Alice Smith',
                    guestEmail: 'alice@example.com',
                    numberOfGuests: 2,
                    totalPrice: 1000,
                    checkInDate: subDays(today, 3),
                    checkOutDate: addDays(today, 4),
                    status: 'confirmed'
                });

                // 2. Future booking in the middle of the month
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Bob Johnson',
                    guestEmail: 'bob@example.com',
                    numberOfGuests: 3,
                    totalPrice: 1200,
                    checkInDate: addDays(today, 8),
                    checkOutDate: addDays(today, 12),
                    status: 'confirmed'
                });

                // 3. Booking at the end of the month
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Carol Wilson',
                    guestEmail: 'carol@example.com',
                    numberOfGuests: 2,
                    totalPrice: 900,
                    checkInDate: addDays(currentMonthEnd, -5),
                    checkOutDate: addDays(currentMonthEnd, 2),
                    status: 'confirmed'
                });

                // 4. Completed booking
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Dave Brown',
                    guestEmail: 'dave@example.com',
                    numberOfGuests: 4,
                    totalPrice: 1500,
                    checkInDate: subDays(today, 15),
                    checkOutDate: subDays(today, 10),
                    status: 'completed'
                });

                // 5. Cancelled booking
                await RoomBooking.create({
                    roomId: roomType._id,
                    guestName: 'Eve Davis',
                    guestEmail: 'eve@example.com',
                    numberOfGuests: 2,
                    totalPrice: 800,
                    checkInDate: addDays(today, 15),
                    checkOutDate: addDays(today, 20),
                    status: 'cancelled'
                });
            }
        }

        console.log('Bookings seeding completed successfully');
    } catch (error) {
        console.error('Error seeding bookings:', error);
    } finally {
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
    }
}

seedBookings(); 