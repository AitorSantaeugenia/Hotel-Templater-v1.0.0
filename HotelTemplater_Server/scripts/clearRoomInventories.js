const mongoose = require('mongoose');
const RoomInventory = require('../models/roomInventory.model');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/hotel-templater', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const clearRoomInventories = async () => {
    try {
        const result = await RoomInventory.deleteMany({});
        console.log(`Successfully deleted ${result.deletedCount} room inventories`);
    } catch (error) {
        console.error('Error clearing room inventories:', error);
    } finally {
        mongoose.disconnect();
    }
};

clearRoomInventories(); 