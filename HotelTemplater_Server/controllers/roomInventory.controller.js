exports.checkAvailabilityRange = async (req, res) => {
    try {
        const { roomId, startDate, endDate } = req.body;

        if (!roomId || !startDate || !endDate) {
            return res.status(400).json({ message: 'Missing required parameters' });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        console.log('Checking availability for:', {
            roomId,
            startDate: start.toISOString(),
            endDate: end.toISOString()
        });

        // Get all inventories for the room in the date range
        const inventories = await RoomInventory.find({
            roomId,
            date: {
                $gte: start,
                $lte: end
            }
        }).sort({ date: 1 });

        console.log('Found inventories:', inventories.length);

        // Transform the data into the format expected by the frontend
        const availability = {};
        inventories.forEach(inventory => {
            const dateStr = inventory.date.toISOString().split('T')[0];
            availability[dateStr] = {
                status: inventory.status,
                available: inventory.availableQuantity > 0
            };
        });

        // Fill in any missing dates with 'available' status
        const currentDate = new Date(start);
        while (currentDate <= end) {
            const dateStr = currentDate.toISOString().split('T')[0];
            if (!availability[dateStr]) {
                availability[dateStr] = {
                    status: 'available',
                    available: true
                };
            }
            currentDate.setDate(currentDate.getDate() + 1);
        }

        console.log('Returning availability data:', availability);
        res.status(200).json({ availability });
    } catch (error) {
        console.error('Error checking availability range:', error);
        res.status(500).json({ message: 'Error checking availability' });
    }
}; 