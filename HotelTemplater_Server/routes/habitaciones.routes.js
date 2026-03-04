const express = require('express');
const router = express.Router();
const { RoomType } = require('../models');

// GET /api/paginas/habitaciones - Full room types (type, bedType, size, floor, viewType, basePrice, status) for /habitaciones page
router.get('/', async (req, res) => {
    try {
        const roomTypes = await RoomType.find().lean();
        const normalized = roomTypes.map((r) => {
            const price = r.basePrice != null ? r.basePrice : (r.price != null ? r.price : r.price_per_night);
            return {
                _id: r._id,
                name: r.name ?? null,
                description: r.description ?? null,
                type: r.type ?? null,
                bedType: r.bedType ?? null,
                maxGuests: r.maxGuests ?? null,
                size: r.size ?? null,
                floor: r.floor ?? null,
                viewType: r.viewType ?? null,
                basePrice: price ?? null,
                price: price ?? null,
                amenities: r.amenities || [],
                images: r.images || [],
                status: r.status || 'Available',
                roomNumber: r.roomNumber ?? null,
                initialQuantity: r.initialQuantity ?? null
            };
        });
        res.json(normalized);
    } catch (error) {
        console.error('Error fetching room types:', error);
        res.status(500).json({ message: 'Error al obtener los tipos de habitación' });
    }
});

module.exports = router; 