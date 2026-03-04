const mongoose = require('mongoose');

const roomInventorySchema = new mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RoomType',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    totalQuantity: {
        type: Number,
        required: true,
        default: 5
    },
    availableQuantity: {
        type: Number,
        required: true,
        default: 5
    },
    status: {
        type: String,
        enum: ['available', 'maintenance', 'reserved', 'booked'],
        default: 'available'
    }
}, {
    timestamps: true
});

// Drop existing index and create new one
roomInventorySchema.index({ roomId: 1, date: 1 }, { unique: true, dropDups: true });

module.exports = mongoose.model('RoomInventory', roomInventorySchema); 