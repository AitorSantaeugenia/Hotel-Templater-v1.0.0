/**
 * Full seed: Room types (with type, bedType, maxGuests, size, floor, viewType, basePrice, status)
 * then Room inventory for availability calendar.
 * Use: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const RoomType = require('./models/RoomType.model');
const RoomInventory = require('./models/RoomInventory.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db';

const roomTypesData = [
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

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB:', MONGODB_URI);

    await RoomType.deleteMany({});
    console.log('Cleared room types');
    const roomTypes = await RoomType.create(roomTypesData);
    console.log('Created', roomTypes.length, 'room types (type, bedType, maxGuests, size, floor, viewType, basePrice, status)');

    await RoomInventory.deleteMany({});
    console.log('Cleared room inventory');
    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + 6);
    endDate.setHours(23, 59, 59, 999);
    // 08/03/2026–12/03/2026: maintenance for all room types (yellow in availability-calendar)
    const maintenanceStart = new Date('2026-03-08');
    const maintenanceEnd = new Date('2026-03-12');
    maintenanceStart.setHours(0, 0, 0, 0);
    maintenanceEnd.setHours(23, 59, 59, 999);
    const inventoryRecords = [];
    for (const rt of roomTypes) {
      let d = new Date(startDate);
      while (d <= endDate) {
        const isMaintenance = d >= maintenanceStart && d <= maintenanceEnd;
        inventoryRecords.push({
          roomId: rt._id,
          date: new Date(d),
          totalQuantity: 5,
          availableQuantity: isMaintenance ? 0 : 5,
          status: isMaintenance ? 'maintenance' : 'available'
        });
        d.setDate(d.getDate() + 1);
      }
    }
    await RoomInventory.insertMany(inventoryRecords);
    console.log('Created', inventoryRecords.length, 'inventory records for availability calendar');
    console.log('08/03/2026–12/03/2026 set as maintenance (yellow in calendar)');

    await mongoose.connection.close();
    console.log('Seed done. Restart the server and reload /habitaciones.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
