const express = require('express');
const router = express.Router();

// Get contact information
router.get('/', (req, res) => {
    try {
        const contactInfo = [{
            image: "https://media-cdn.tripadvisor.com/media/photo-s/16/1a/ea/54/hotel-presidente-4s.jpg",
            nombre: "Hotel Presidente",
            direct: "123 Hotel Street, City, Country",
            codigoP: "12345",
            telf: "+1 234 567 890",
            email: "contact@hotel.com"
        }];
        res.json(contactInfo);
    } catch (error) {
        console.error('Error fetching contact information:', error);
        res.status(500).json({ message: 'Error al obtener la información de contacto' });
    }
});

module.exports = router; 