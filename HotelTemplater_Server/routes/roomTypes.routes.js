const express = require('express');
const router = express.Router();
const RoomType = require('../models/RoomType.model');

// GET /api/room-types - Get all room types
router.get('/', async (req, res) => {
    try {
        const roomTypes = await RoomType.find({}, 'name type basePrice maxGuests description amenities');
        res.json(roomTypes);
    } catch (error) {
        console.error('Error fetching room types:', error);
        res.status(500).json({ message: 'Error fetching room types' });
    }
});

module.exports = router; 