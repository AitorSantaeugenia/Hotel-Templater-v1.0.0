const mongoose = require('mongoose');

const roomTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        required: true,
        trim: true
    },
    floor: {
        type: Number,
        required: true
    },
    roomNumber: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    maxGuests: {
        type: Number,
        required: true
    },
    basePrice: {
        type: Number,
        required: true
    },
    bedType: {
        type: String,
        required: true,
        trim: true
    },
    viewType: {
        type: String,
        required: true,
        trim: true
    },
    size: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    initialQuantity: {
        type: Number,
        default: 1
    },
    status: {
        type: String,
        enum: ['Available', 'Occupied', 'Maintenance'],
        default: 'Available'
    },
    isActive: {
        type: Boolean,
        default: false
    },
    amenities: [{
        type: String,
        trim: true
    }],
    houseRules: [{
        type: String,
        trim: true
    }],
    images: [{
        type: String,
        trim: true
    }]
}, {
    timestamps: true
});

// Índice compuesto para asegurar que no haya habitaciones duplicadas en el mismo piso
roomTypeSchema.index({ floor: 1, roomNumber: 1 }, { unique: true });

const RoomType = mongoose.model('RoomType', roomTypeSchema);

module.exports = RoomType; 