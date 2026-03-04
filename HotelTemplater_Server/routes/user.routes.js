const express = require('express');
const router = express.Router();
const { User } = require('../models');
const { isAuthenticated } = require('../middleware/jwt.middleware');

// Actualizar perfil del usuario
router.put('/profile', isAuthenticated, async (req, res) => {
    try {
        const { image } = req.body;
        const userId = req.auth._id;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { image },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json(updatedUser);
    } catch (error) {
        console.error('Error al actualizar el perfil:', error);
        res.status(500).json({ message: 'Error al actualizar el perfil' });
    }
});

module.exports = router; 