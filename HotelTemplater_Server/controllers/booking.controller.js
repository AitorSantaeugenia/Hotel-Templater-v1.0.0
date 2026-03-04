const RoomBooking = require('../models/roomBooking.model');

const getBookings = async (req, res) => {
    try {
        const { roomId, startDate, endDate } = req.query;

        // Construir el query de filtro
        const filter = {};
        
        if (roomId) {
            filter.roomId = roomId;
        }

        if (startDate && endDate) {
            filter.$or = [
                // Bookings que empiezan dentro del rango
                {
                    checkInDate: {
                        $gte: new Date(startDate),
                        $lte: new Date(endDate)
                    }
                },
                // Bookings que terminan dentro del rango
                {
                    checkOutDate: {
                        $gte: new Date(startDate),
                        $lte: new Date(endDate)
                    }
                },
                // Bookings que cubren todo el rango
                {
                    checkInDate: { $lte: new Date(startDate) },
                    checkOutDate: { $gte: new Date(endDate) }
                }
            ];
        }

        // Obtener los bookings con los filtros
        const bookings = await RoomBooking.find(filter)
            .sort({ checkInDate: 1 });

        res.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ message: 'Error al obtener las reservas' });
    }
};

module.exports = {
    getBookings
}; 