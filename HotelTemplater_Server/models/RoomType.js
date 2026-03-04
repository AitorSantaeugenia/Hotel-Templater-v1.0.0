const mongoose = require('mongoose');

const roomTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    type: {
        type: String,
        required: true,
        enum: ['Standard', 'Suite', 'Deluxe', 'Presidential']
    },
    floor: {
        type: Number,
        required: true
    },
    roomNumber: {
        type: String,
        required: true,
        unique: true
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
        enum: ['Single', 'Double', 'Queen', 'King']
    },
    viewType: {
        type: String,
        required: true,
        enum: ['City View', 'Garden View', 'Sea View', 'Mountain View', 'Pool View', 'No View']
    },
    size: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    initialQuantity: {
        type: Number,
        required: true,
        default: 1
    },
    status: {
        type: String,
        enum: ['Available', 'Maintenance', 'Reserved', 'Booked'],
        default: 'Available'
    },
    isActive: {
        type: Boolean,
        default: false
    },
    amenities: [{
        type: String
    }],
    houseRules: [{
        type: String
    }],
    images: [{
        type: String
    }]
}, {
    timestamps: true
});

roomTypeSchema.index({ floor: 1, roomNumber: 1 }, { unique: true });

module.exports = mongoose.model('RoomType', roomTypeSchema); 