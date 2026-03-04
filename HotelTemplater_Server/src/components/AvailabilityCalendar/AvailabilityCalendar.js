const fetchAvailability = async () => {
    try {
        setIsLoading(true);
        setError(null);

        // Obtener el ID de la habitación basado en el tipo
        const roomResponse = await axios.get(`${API_URL}/api/rooms/type/${searchData.roomType}`);
        const roomId = roomResponse.data._id;

        // Obtener disponibilidad
        const availabilityResponse = await axios.get(`${API_URL}/api/rooms/availability`, {
            params: {
                roomId,
                startDate: format(startDate, 'yyyy-MM-dd'),
                endDate: format(endDate, 'yyyy-MM-dd')
            }
        });

        // Obtener bookings existentes
        const bookingsResponse = await axios.get(`${API_URL}/api/bookings`, {
            params: {
                roomId,
                startDate: format(startDate, 'yyyy-MM-dd'),
                endDate: format(endDate, 'yyyy-MM-dd')
            }
        });

        // Procesar disponibilidad y bookings
        const processedAvailability = availabilityResponse.data.map(day => {
            // Encontrar si hay algún booking que cubra este día
            const hasBooking = bookingsResponse.data.some(booking => {
                const bookingStart = new Date(booking.checkInDate);
                const bookingEnd = new Date(booking.checkOutDate);
                const currentDate = new Date(day.date);
                
                // El día está ocupado si está entre checkIn (inclusive) y checkOut (exclusive)
                return currentDate >= bookingStart && currentDate < bookingEnd;
            });

            return {
                ...day,
                isBooked: hasBooking,
                availableQuantity: hasBooking ? 0 : day.availableQuantity
            };
        });

        setAvailability(processedAvailability);
    } catch (error) {
        console.error('Error fetching availability:', error);
        setError('Error al cargar la disponibilidad. Por favor, inténtalo de nuevo.');
    } finally {
        setIsLoading(false);
    }
}; 