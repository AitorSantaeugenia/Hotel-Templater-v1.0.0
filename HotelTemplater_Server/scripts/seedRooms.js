const mongoose = require('mongoose');
const Room = require('../models/Room.model');

const sampleRooms = [
    {
        name: "Ocean View Suite",
        roomNumber: "101",
        type: "Suite",
        bedType: "King",
        maxGuests: 2,
        basePrice: 299,
        floor: 1,
        size: 45,
        viewType: "Ocean View",
        status: "Available",
        amenities: ["WiFi", "Air Conditioning", "TV", "Mini Bar", "Balcony", "Ocean View", "Room Service"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Luxurious suite with stunning ocean views and private balcony",
        isActive: true
    },
    {
        name: "Family Deluxe Room",
        roomNumber: "205",
        type: "Family Room",
        bedType: "Queen",
        maxGuests: 4,
        basePrice: 199,
        floor: 2,
        size: 35,
        viewType: "Garden View",
        status: "Occupied",
        amenities: ["WiFi", "Air Conditioning", "TV", "Refrigerator", "Garden View", "Kitchen"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Spacious family room perfect for parents and children",
        isActive: true
    },
    {
        name: "Presidential Suite",
        roomNumber: "301",
        type: "Presidential Suite",
        bedType: "King",
        maxGuests: 2,
        basePrice: 599,
        floor: 3,
        size: 120,
        viewType: "Ocean View",
        status: "Reserved",
        amenities: ["WiFi", "Air Conditioning", "TV", "Mini Bar", "Balcony", "Ocean View", "Room Service", "Kitchen", "Living Room", "Dining Area", "Concierge Service"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590073242678-ffee8a96f8d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Ultimate luxury experience with private pool and butler service",
        isActive: true
    },
    {
        name: "Standard Single Room",
        roomNumber: "102",
        type: "Single Room",
        bedType: "Single",
        maxGuests: 1,
        basePrice: 99,
        floor: 1,
        size: 20,
        viewType: "City View",
        status: "Available",
        amenities: ["WiFi", "Air Conditioning", "TV", "Work Desk"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Comfortable single room with all essential amenities",
        isActive: true
    },
    {
        name: "Double Room",
        roomNumber: "203",
        type: "Double Room",
        bedType: "Queen",
        maxGuests: 2,
        basePrice: 149,
        floor: 2,
        size: 25,
        viewType: "Garden View",
        status: "Maintenance",
        amenities: ["WiFi", "Air Conditioning", "TV", "Mini Bar"],
        images: [
            {
                url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
                isMain: true
            }
        ],
        description: "Classic double room with modern amenities",
        isActive: true
    }
];

const seedRooms = async () => {
    try {
        // Connect to MongoDB with the correct database name
        await mongoose.connect('mongodb://localhost:27017/hotel-templater', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB');

        // Clear existing rooms
        await Room.deleteMany({});
        console.log('Cleared existing rooms');

        // Insert sample rooms
        const rooms = await Room.insertMany(sampleRooms);
        console.log(`Successfully added ${rooms.length} rooms to the database`);

        // Close the connection
        await mongoose.connection.close();
        console.log('Database connection closed');
    } catch (error) {
        console.error('Error seeding rooms:', error);
    }
};

// Run the seeding function
seedRooms(); 