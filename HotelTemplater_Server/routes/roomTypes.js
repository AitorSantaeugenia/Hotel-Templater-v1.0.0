const express = require('express');
const router = express.Router();
const RoomType = require('../models/RoomType.model');
const mongoose = require('mongoose');
const { isAuthenticated } = require('../middleware/jwt.middleware');

// Ruta pública para obtener tipos de habitación
router.get('/', async (req, res) => {
  console.log('GET /api/room-types endpoint called');
  
  try {
    // Verificar conexión a la base de datos
    const dbState = mongoose.connection.readyState;
    console.log('Database connection state:', dbState);
    
    if (dbState !== 1) {
      console.error('Database not connected. State:', dbState);
      return res.status(500).json({ 
        message: 'Database connection error',
        error: 'Database is not connected'
      });
    }

    // Obtener todos los documentos
    console.log('Querying database...');
    const allDocuments = await RoomType.find({});
    console.log('Total documents found:', allDocuments.length);
    
    if (!allDocuments || allDocuments.length === 0) {
      return res.json([]);
    }

    const types = allDocuments.map(doc => doc.type).filter(Boolean);
    const uniqueTypes = [...new Set(types)].sort();
    res.json(uniqueTypes);
  } catch (error) {
    console.error('Error in /room-types endpoint:', {
      message: error.message,
      stack: error.stack,
      name: error.name
    });
    res.status(500).json({ 
      message: 'Error fetching room types',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Rutas protegidas que requieren autenticación
router.use(isAuthenticated);

// ... existing routes ...

module.exports = router; 