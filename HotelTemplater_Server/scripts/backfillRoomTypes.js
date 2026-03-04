/**
 * Backfill missing RoomType fields (type, bedType, size, floor, viewType, basePrice, status)
 * using name and description. Run: node scripts/backfillRoomTypes.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const RoomType = require('../models/RoomType.model');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel_db';

function inferFromNameAndDescription(name = '', description = '') {
  const text = `${(name || '')} ${(description || '')}`.toLowerCase();
  let type = 'Standard';
  let viewType = 'Garden View';
  let bedType = 'Double';
  let size = 28;
  let floor = 1;
  let basePrice = 99;
  let maxGuests = 2;

  // View from name/description
  if (text.includes('mountain')) viewType = 'Mountain View';
  else if (text.includes('ocean') || text.includes('sea')) viewType = 'Ocean View';
  else if (text.includes('garden')) viewType = 'Garden View';
  else if (text.includes('city')) viewType = 'City View';
  else if (text.includes('pool')) viewType = 'Pool View';

  // Type and related defaults from name/description
  if (text.includes('presidential')) {
    type = 'Presidential';
    bedType = 'King';
    size = 100;
    floor = 4;
    basePrice = 599;
    maxGuests = 4;
  } else if (text.includes('suite') && !text.includes('standard')) {
    type = 'Suite';
    bedType = 'King';
    size = 45;
    floor = 1;
    basePrice = 299;
    maxGuests = 2;
  } else if (text.includes('deluxe')) {
    type = 'Deluxe';
    bedType = 'Queen';
    size = 35;
    floor = 2;
    basePrice = 199;
    maxGuests = 2;
  } else if (text.includes('standard')) {
    type = 'Standard';
    bedType = 'Double';
    size = 30;
    floor = 3;
    basePrice = 149;
    maxGuests = 2;
  }

  return { type, viewType, bedType, size, floor, basePrice, maxGuests };
}

async function backfill() {
  try {
    await mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to MongoDB:', MONGODB_URI);

    const roomTypes = await RoomType.find().lean();
    console.log('Found', roomTypes.length, 'room types');

    for (const r of roomTypes) {
      const inferred = inferFromNameAndDescription(r.name, r.description);
      const updates = {};

      if (r.type == null || r.type === '') updates.type = inferred.type;
      if (r.bedType == null || r.bedType === '') updates.bedType = inferred.bedType;
      if (r.maxGuests == null || r.maxGuests === '') updates.maxGuests = inferred.maxGuests;
      if (r.size == null || r.size === '') updates.size = inferred.size;
      if (r.floor == null || r.floor === '') updates.floor = inferred.floor;
      if (r.viewType == null || r.viewType === '') updates.viewType = inferred.viewType;
      if (r.basePrice == null || r.basePrice === '') updates.basePrice = inferred.basePrice;
      if (r.status == null || r.status === '') updates.status = 'Available';
      if (r.roomNumber == null || r.roomNumber === '') {
        const floor = updates.floor ?? r.floor ?? 1;
        updates.roomNumber = `F${floor}-${r._id.toString().slice(-4)}`;
      }

      if (Object.keys(updates).length === 0) {
        console.log('  [OK]', r.name, '- already complete');
        continue;
      }

      await RoomType.updateOne({ _id: r._id }, { $set: updates });
      console.log('  [Updated]', r.name, '->', updates);
    }

    console.log('Backfill done. Restart server and reload /habitaciones.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Backfill failed:', error);
    process.exit(1);
  }
}

backfill();
