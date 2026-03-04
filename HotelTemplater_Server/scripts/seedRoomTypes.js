/**
 * Seed room types with all required fields:
 * Type, Bed Type, Max Guests, Size, Floor, View, Price (+ name, description, amenities, images, etc.)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const RoomType = require('../models/RoomType.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db';

const roomTypes = [
  {
    name: 'Ocean View Suite',
    type: 'Suite',
    bedType: 'King',
    maxGuests: 2,
    size: 45,
    floor: 1,
    viewType: 'Ocean View',
    basePrice: 299,
    roomNumber: '101',
    description: 'Luxurious suite with stunning ocean views and private balcony',
    status: 'Available',
    isActive: true,
    initialQuantity: 1,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Ocean View', 'Private Balcony'],
    houseRules: ['No smoking', 'No pets'],
    images: ['https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg']
  },
  {
    name: 'Mountain View Deluxe',
    type: 'Deluxe',
    bedType: 'Queen',
    maxGuests: 2,
    size: 35,
    floor: 2,
    viewType: 'Mountain View',
    basePrice: 199,
    roomNumber: '201',
    description: 'Spacious deluxe room with breathtaking mountain views',
    status: 'Available',
    isActive: true,
    initialQuantity: 1,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Mountain View'],
    houseRules: ['No smoking', 'No pets'],
    images: ['https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg']
  },
  {
    name: 'Garden Standard',
    type: 'Standard',
    bedType: 'Double',
    maxGuests: 2,
    size: 30,
    floor: 3,
    viewType: 'Garden View',
    basePrice: 149,
    roomNumber: '301',
    description: 'Comfortable standard room overlooking our beautiful garden',
    status: 'Available',
    isActive: true,
    initialQuantity: 1,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Safe'],
    houseRules: ['No smoking', 'No pets'],
    images: ['https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg']
  },
  {
    name: 'Presidential Suite',
    type: 'Presidential',
    bedType: 'King',
    maxGuests: 4,
    size: 100,
    floor: 4,
    viewType: 'Ocean View',
    basePrice: 599,
    roomNumber: '401',
    description: 'Ultimate luxury with panoramic ocean views and exclusive amenities',
    status: 'Available',
    isActive: true,
    initialQuantity: 1,
    amenities: ['WiFi', 'TV', 'Air Conditioning', 'Mini Bar', 'Safe', 'Ocean View', 'Private Pool', 'Butler Service'],
    houseRules: ['No smoking', 'No pets'],
    images: ['https://sthotelsmalta.com/wp-content/uploads/2022/06/modern-luxury-bedroom-suite-and-bathroom-with-working-table-scaled.jpg']
  }
];

async function seedRoomTypes() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB:', MONGODB_URI);

    await RoomType.deleteMany({});
    console.log('Cleared existing room types');

    const created = await RoomType.create(roomTypes);
    console.log(`Created ${created.length} room types with Type, Bed Type, Max Guests, Size, Floor, View and Price.`);

    await mongoose.connection.close();
    console.log('Done.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seedRoomTypes();
