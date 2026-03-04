const express = require('express');
const Hotel = require('../models/Hotel.model');
const RoomType = require('../models/RoomType.model');

const router = express.Router();

// GET /paginas/hotel - Retrieves hotel information
router.get('/hotel', async (req, res, next) => {
  try {
    const hotel = await Hotel.find();
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ 
      message: 'Error fetching hotel information',
      error: err.message
    });
  }
});

// GET /paginas/habitaciones - Full room types for habitaciones page (all fields; ensure price for later use)
router.get('/habitaciones', async (req, res, next) => {
  try {
    const roomTypes = await RoomType.find().lean();
    const normalized = roomTypes.map((r) => {
      const price = r.basePrice != null ? r.basePrice : (r.price != null ? r.price : r.price_per_night);
      return {
        _id: r._id,
        name: r.name,
        description: r.description,
        type: r.type,
        bedType: r.bedType,
        maxGuests: r.maxGuests,
        size: r.size,
        floor: r.floor,
        viewType: r.viewType,
        basePrice: price,
        price,
        amenities: r.amenities || [],
        images: r.images || [],
        status: r.status,
        roomNumber: r.roomNumber,
        initialQuantity: r.initialQuantity
      };
    });
    res.json(normalized);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching room types', error: err.message });
  }
});

module.exports = router; 