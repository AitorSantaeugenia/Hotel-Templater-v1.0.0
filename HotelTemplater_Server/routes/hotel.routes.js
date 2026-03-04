const express = require('express');
const router = express.Router();

// Get hotel information
router.get('/', (req, res) => {
    res.json({
        name: 'Hotel Templater',
        description: 'Un hotel de lujo en el corazón de la ciudad',
        address: 'Calle Principal 123',
        phone: '+34 123 456 789',
        email: 'info@hoteltemplater.com',
        amenities: [
            'WiFi gratuito',
            'Piscina',
            'Spa',
            'Restaurante',
            'Gimnasio',
            'Parking'
        ]
    });
});

module.exports = router; 