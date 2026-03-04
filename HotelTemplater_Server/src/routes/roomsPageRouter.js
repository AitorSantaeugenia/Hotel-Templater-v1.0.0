// Public endpoint for checking room availability
router.get('/public/availability', async (req, res) => {
  try {
    const { checkIn, checkOut, guests, roomType } = req.query;

    if (!checkIn || !checkOut || !guests || !roomType) {
      return res.status(400).json({ error: 'Missing required parameters' });
    }

    // Find available rooms
    const availableRooms = await Room.find({
      type: roomType,
      maxGuests: { $gte: parseInt(guests) },
      isActive: true
    });

    // Check for existing reservations
    const existingReservations = await Reservation.find({
      $or: [
        {
          checkIn: { $lte: new Date(checkOut) },
          checkOut: { $gte: new Date(checkIn) }
        }
      ]
    });

    // Filter out rooms that are already reserved
    const reservedRoomIds = existingReservations.map(res => res.roomId);
    const trulyAvailableRooms = availableRooms.filter(room => !reservedRoomIds.includes(room._id));

    // Format response
    const formattedRooms = trulyAvailableRooms.map(room => ({
      _id: room._id,
      name: room.name,
      type: room.type,
      price: room.price,
      maxGuests: room.maxGuests,
      available: true
    }));

    res.json(formattedRooms);
  } catch (error) {
    console.error('Error checking availability:', error);
    res.status(500).json({ error: 'Error checking room availability' });
  }
}); 