const express = require('express');
const router = express.Router();
const { RoomType } = require('../models');

// Get all room types
router.get('/', async (req, res) => {
    console.log('GET /api/room-types - Fetching all room types');
    try {
        const roomTypes = await RoomType.find();
        console.log('Found room types:', roomTypes);
        res.json(roomTypes);
    } catch (error) {
        console.error('Error fetching room types:', error);
        res.status(500).json({ message: 'Error al obtener los tipos de habitación' });
    }
});

// Get room type by ID
router.get('/:id', async (req, res) => {
    try {
        const roomType = await RoomType.findById(req.params.id);
        if (!roomType) {
            return res.status(404).json({ message: 'Tipo de habitación no encontrado' });
        }
        res.json(roomType);
    } catch (error) {
        console.error('Error fetching room type:', error);
        res.status(500).json({ message: 'Error al obtener el tipo de habitación' });
    }
});

// Get room type by name
router.get('/type/:name', async (req, res) => {
    try {
        const roomType = await RoomType.findOne({ name: req.params.name });
        if (!roomType) {
            return res.status(404).json({ message: 'Tipo de habitación no encontrado' });
        }
        res.json(roomType);
    } catch (error) {
        console.error('Error fetching room type:', error);
        res.status(500).json({ message: 'Error al obtener el tipo de habitación' });
    }
});

module.exports = router; 