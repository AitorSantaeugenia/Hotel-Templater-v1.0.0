const express = require('express');
const RoomType = require('../models/RoomType.model');

const router = express.Router();

// GET /api/paginas/habitaciones - Returns all room types with full fields (type, bedType, size, floor, viewType, basePrice)
router.get('/', async (req, res, next) => {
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
				status: r.status || 'Available',
				roomNumber: r.roomNumber,
				initialQuantity: r.initialQuantity
			};
		});
		res.json(normalized);
	} catch (err) {
		res.status(500).json(err);
	}
});

module.exports = router;
