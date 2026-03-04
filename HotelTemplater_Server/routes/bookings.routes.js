const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking.model');
const RoomType = require('../models/RoomType.model');
const { isAuthenticated, isAdmin } = require('../middleware/jwt.middleware');
const RoomBooking = require('../models/RoomBooking.model');
const Stripe = require('stripe');

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

// Validation middleware
const validateBookingDates = (req, res, next) => {
    const { checkIn, checkOut } = req.body;
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if dates are valid
    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
        return res.status(400).json({ message: 'Invalid date format' });
    }

    // Check if check-in is in the future
    if (checkInDate < today) {
        return res.status(400).json({ message: 'Check-in date must be in the future' });
    }

    // Check if check-out is after check-in
    if (checkOutDate <= checkInDate) {
        return res.status(400).json({ message: 'Check-out date must be after check-in date' });
    }

    // Check if booking is not too far in the future (e.g., 1 year)
    const maxFutureDate = new Date();
    maxFutureDate.setFullYear(maxFutureDate.getFullYear() + 1);
    if (checkInDate > maxFutureDate) {
        return res.status(400).json({ message: 'Cannot book more than 1 year in advance' });
    }

    next();
};

const validateGuestDetails = (req, res, next) => {
    const { guestDetails } = req.body;
    const { numberOfGuests, contactEmail, contactPhone } = guestDetails;

    if (!numberOfGuests || numberOfGuests < 1) {
        return res.status(400).json({ message: 'Invalid number of guests' });
    }

    if (!contactEmail || !contactEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        return res.status(400).json({ message: 'Invalid email format' });
    }

    if (!contactPhone || !contactPhone.match(/^\+?[\d\s-]{10,}$/)) {
        return res.status(400).json({ message: 'Invalid phone number format' });
    }

    next();
};

// Validate booking modification
const validateBookingModification = (req, res, next) => {
    const { type, newValue } = req.body;

    switch (type) {
        case 'dates':
            if (!newValue.checkIn || !newValue.checkOut) {
                return res.status(400).json({ message: 'Check-in and check-out dates are required' });
            }
            const checkInDate = new Date(newValue.checkIn);
            const checkOutDate = new Date(newValue.checkOut);
            if (checkOutDate <= checkInDate) {
                return res.status(400).json({ message: 'Check-out date must be after check-in date' });
            }
            break;
        case 'rooms':
            if (typeof newValue !== 'number' || newValue < 1 || newValue > 10) {
                return res.status(400).json({ message: 'Number of rooms must be between 1 and 10' });
            }
            break;
        case 'guests':
            if (!newValue.numberOfGuests || newValue.numberOfGuests < 1) {
                return res.status(400).json({ message: 'Invalid number of guests' });
            }
            if (!newValue.contactEmail || !newValue.contactEmail.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
                return res.status(400).json({ message: 'Invalid email format' });
            }
            if (!newValue.contactPhone || !newValue.contactPhone.match(/^\+?[\d\s-]{10,}$/)) {
                return res.status(400).json({ message: 'Invalid phone number format' });
            }
            break;
        case 'special_requests':
            if (typeof newValue !== 'string') {
                return res.status(400).json({ message: 'Special requests must be a string' });
            }
            break;
        default:
            return res.status(400).json({ message: 'Invalid modification type' });
    }

    next();
};

// Validate early check-in/late check-out request
const validateCheckInOutRequest = (req, res, next) => {
    const { type, time } = req.body;

    if (!['earlyCheckIn', 'lateCheckOut'].includes(type)) {
        return res.status(400).json({ message: 'Invalid request type' });
    }

    if (!time || !time.match(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
        return res.status(400).json({ message: 'Invalid time format. Use HH:MM' });
    }

    next();
};

// Create a new booking (status/paymentStatus start as pending)
router.post('/', isAuthenticated, validateBookingDates, validateGuestDetails, async (req, res, next) => {
    try {
        const auth = req.auth || req.user;
        const userId = auth && (auth._id || auth.id);
        if (!userId) {
            return res.status(401).json({ message: 'Authentication required' });
        }

        const {
            roomTypeId,
            checkIn,
            checkOut,
            numberOfRooms,
            guestDetails,
            specialRequests
        } = req.body;

        // Validate input
        if (!roomTypeId || !checkIn || !checkOut || !numberOfRooms || !guestDetails) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Validate number of rooms
        if (numberOfRooms < 1 || numberOfRooms > 10) {
            return res.status(400).json({ message: 'Number of rooms must be between 1 and 10' });
        }

        // Check if dates are available (no overlapping non-cancelled bookings)
        const existingBookings = await Booking.find({
            roomTypeId,
            status: { $ne: 'cancelled' },
            checkIn: { $lt: new Date(checkOut) },
            checkOut: { $gt: new Date(checkIn) }
        });

        if (existingBookings.length > 0) {
            return res.status(400).json({ message: 'Selected dates are not available' });
        }

        // Total price: use RoomType basePrice if we have it
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        if (checkInDate >= checkOutDate) {
            return res.status(400).json({ message: 'Check-out must be after check-in' });
        }
        const days = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
        const roomTypeDoc = await RoomType.findById(roomTypeId).lean();
        const basePrice = (roomTypeDoc && (roomTypeDoc.basePrice != null)) ? roomTypeDoc.basePrice : 0;
        const totalPrice = basePrice * days * numberOfRooms;

        // Create booking
        const booking = await Booking.create({
            roomTypeId,
            userId,
            checkIn,
            checkOut,
            numberOfRooms,
            totalPrice,
            guestDetails,
            specialRequests: specialRequests || ''
        });

        res.status(201).json(booking);
    } catch (error) {
        console.error('POST /bookings error:', error.message, error.stack);
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message).join('; ');
            return res.status(400).json({ message: messages || 'Validation failed' });
        }
        next(error);
    }
});

// Create Stripe Checkout session for a booking
router.post('/:bookingId/create-checkout-session', isAuthenticated, async (req, res, next) => {
    try {
        if (!stripe) {
            return res.status(500).json({ message: 'Stripe is not configured on the server' });
        }

        const { bookingId } = req.params;
        const booking = await Booking.findById(bookingId).populate('roomTypeId', 'name type basePrice');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.userId.toString() !== req.auth._id && !req.auth.isAdmin) {
            return res.status(403).json({ message: 'Not authorized to pay for this booking' });
        }

        if (booking.paymentStatus === 'paid') {
            return res.status(400).json({ message: 'Booking is already paid' });
        }

        const amount = Math.round(booking.totalPrice * 100);
        if (!amount || amount <= 0) {
            return res.status(400).json({ message: 'Invalid booking amount' });
        }

        const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

        const session = await stripe.checkout.sessions.create({
            mode: 'payment',
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'eur',
                        product_data: {
                            name: `Hotel booking - ${booking.roomTypeId?.name || 'Room'}`
                        },
                        unit_amount: amount
                    },
                    quantity: 1
                }
            ],
            metadata: {
                bookingId: booking._id.toString(),
                userId: req.auth._id
            },
            success_url: `${frontendUrl}/booking-confirmation/${booking._id}?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${frontendUrl}/booking-details`
        });

        res.json({ url: session.url });
    } catch (error) {
        next(error);
    }
});

// Confirm payment after returning from Stripe Checkout
router.post('/:bookingId/confirm-payment', isAuthenticated, async (req, res, next) => {
    try {
        if (!stripe) {
            return res.status(500).json({ message: 'Stripe is not configured on the server' });
        }

        const { bookingId } = req.params;
        const { sessionId } = req.body;

        if (!sessionId) {
            return res.status(400).json({ message: 'Missing sessionId' });
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId);

        if (!session || session.payment_status !== 'paid') {
            return res.status(400).json({ message: 'Payment not completed' });
        }

        const booking = await Booking.findById(bookingId)
            .populate('roomTypeId', 'name type basePrice')
            .populate('userId', 'name email');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (booking.userId._id.toString() !== req.auth._id && !req.auth.isAdmin) {
            return res.status(403).json({ message: 'Not authorized to confirm this booking' });
        }

        booking.paymentStatus = 'paid';
        booking.status = 'confirmed';
        await booking.save();

        res.json(booking);
    } catch (error) {
        next(error);
    }
});

// Get all bookings (admin only)
router.get('/', isAuthenticated, isAdmin, async (req, res, next) => {
    try {
        const bookings = await Booking.find()
            .populate('roomTypeId', 'name type basePrice')
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        next(error);
    }
});

// Get booking stats for dashboard (admin only): revenue & counts by day/week/month
router.get('/stats', isAuthenticated, isAdmin, async (req, res, next) => {
    try {
        const now = new Date();
        const toDateStr = (d) => d.toISOString().slice(0, 10);

        // Last 30 days by day
        const dayStart = new Date(now);
        dayStart.setDate(dayStart.getDate() - 30);
        dayStart.setHours(0, 0, 0, 0);
        const bookingsByDay = await Booking.aggregate([
            { $match: { checkIn: { $gte: dayStart }, status: { $nin: ['cancelled'] } } },
            { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$checkIn' } }, count: { $sum: 1 }, revenue: { $sum: '$totalPrice' } } },
            { $sort: { _id: 1 } }
        ]);

        // Last 12 weeks by week
        const weekStart = new Date(now);
        weekStart.setDate(weekStart.getDate() - 12 * 7);
        weekStart.setHours(0, 0, 0, 0);
        const byWeekSimple = await Booking.aggregate([
            { $match: { checkIn: { $gte: weekStart }, status: { $nin: ['cancelled'] } } },
            { $group: { _id: { year: { $year: '$checkIn' }, week: { $week: '$checkIn' } }, count: { $sum: 1 }, revenue: { $sum: '$totalPrice' } } },
            { $sort: { '_id.year': 1, '_id.week': 1 } }
        ]);

        // Last 12 months by month
        const monthStart = new Date(now.getFullYear(), now.getMonth() - 11, 1);
        const bookingsByMonth = await Booking.aggregate([
            { $match: { checkIn: { $gte: monthStart }, status: { $nin: ['cancelled'] } } },
            { $group: { _id: { year: { $year: '$checkIn' }, month: { $month: '$checkIn' } }, count: { $sum: 1 }, revenue: { $sum: '$totalPrice' } } },
            { $sort: { '_id.year': 1, '_id.month': 1 } }
        ]);

        const allPaid = await Booking.aggregate([
            { $match: { paymentStatus: 'paid', status: { $nin: ['cancelled'] } } },
            { $group: { _id: null, total: { $sum: '$totalPrice' }, count: { $sum: 1 } } }
        ]);
        const allBookingsCount = await Booking.countDocuments({ status: { $nin: ['cancelled'] } });
        const summary = {
            totalRevenue: (allPaid[0] && allPaid[0].total) || 0,
            totalBookings: allBookingsCount,
            paidBookingsCount: (allPaid[0] && allPaid[0].count) || 0,
            byDay: bookingsByDay.map((d) => ({ date: d._id, count: d.count, revenue: d.revenue })),
            byWeek: byWeekSimple.map((w) => ({ label: `W${w._id.week} ${w._id.year}`, count: w.count, revenue: w.revenue })),
            byMonth: bookingsByMonth.map((m) => ({ label: `${m._id.year}-${String(m._id.month).padStart(2, '0')}`, count: m.count, revenue: m.revenue }))
        };
        res.json(summary);
    } catch (error) {
        next(error);
    }
});

// Get user's bookings (with full room type info for cards)
router.get('/my-bookings', isAuthenticated, async (req, res, next) => {
    try {
        const bookings = await Booking.find({ userId: req.auth._id })
            .populate('roomTypeId', 'name type basePrice description size bedType viewType maxGuests amenities images')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        next(error);
    }
});

// Get specific booking
router.get('/:bookingId', isAuthenticated, async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.bookingId)
            .populate('roomTypeId', 'name type basePrice')
            .populate('userId', 'name email');

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is authorized to view this booking
        if (booking.userId._id.toString() !== req.auth._id && !req.auth.isAdmin) {
            return res.status(403).json({ message: 'Not authorized to view this booking' });
        }

        res.json(booking);
    } catch (error) {
        next(error);
    }
});

// Cancel booking
router.put('/:bookingId/cancel', isAuthenticated, async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);
        
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is authorized to cancel this booking
        if (booking.userId.toString() !== req.auth._id && !req.auth.isAdmin) {
            return res.status(403).json({ message: 'Not authorized to cancel this booking' });
        }

        // Check if booking can be cancelled
        if (booking.status === 'cancelled' || booking.status === 'completed') {
            return res.status(400).json({ message: 'Booking cannot be cancelled' });
        }

        // Update booking status
        booking.status = 'cancelled';
        booking.cancellationReason = req.body.reason;
        await booking.save();

        // Restore inventory
        await RoomInventory.findByIdAndUpdate(
            booking.roomTypeId,
            { $inc: { availableQuantity: booking.numberOfRooms } }
        );

        res.json(booking);
    } catch (error) {
        next(error);
    }
});

// Update booking status (admin only)
router.put('/:bookingId/status', isAuthenticated, async (req, res, next) => {
    try {
        if (!req.auth.isAdmin) {
            return res.status(403).json({ message: 'Admin access required' });
        }

        const { status } = req.body;
        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        booking.status = status;
        await booking.save();

        res.json(booking);
    } catch (error) {
        next(error);
    }
});

// Request booking modification
router.post('/:bookingId/modify', isAuthenticated, validateBookingModification, async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const { type, newValue, notes } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is authorized
        if (booking.userId.toString() !== req.auth._id) {
            return res.status(403).json({ message: 'Not authorized to modify this booking' });
        }

        // Check if booking can be modified
        if (!['pending', 'confirmed'].includes(booking.status)) {
            return res.status(400).json({ message: 'Booking cannot be modified in its current status' });
        }

        // Store old value based on modification type
        let oldValue;
        switch (type) {
            case 'dates':
                oldValue = { checkIn: booking.checkIn, checkOut: booking.checkOut };
                break;
            case 'rooms':
                oldValue = booking.numberOfRooms;
                break;
            case 'guests':
                oldValue = booking.guestDetails;
                break;
            case 'special_requests':
                oldValue = booking.specialRequests;
                break;
        }

        // Add modification request
        booking.modifications.push({
            type,
            oldValue,
            newValue,
            notes
        });

        await booking.save();

        res.json({
            message: 'Modification request submitted successfully',
            booking
        });
    } catch (error) {
        next(error);
    }
});

// Request early check-in or late check-out
router.post('/:bookingId/check-in-out', isAuthenticated, validateCheckInOutRequest, async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const { type, time, notes } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is authorized
        if (booking.userId.toString() !== req.auth._id) {
            return res.status(403).json({ message: 'Not authorized to modify this booking' });
        }

        // Check if booking can be modified
        if (!['pending', 'confirmed'].includes(booking.status)) {
            return res.status(400).json({ message: 'Request cannot be made in current booking status' });
        }

        // Update the appropriate field
        if (type === 'earlyCheckIn') {
            booking.earlyCheckIn = {
                requested: true,
                time,
                notes
            };
        } else {
            booking.lateCheckOut = {
                requested: true,
                time,
                notes
            };
        }

        await booking.save();

        res.json({
            message: `${type === 'earlyCheckIn' ? 'Early check-in' : 'Late check-out'} request submitted successfully`,
            booking
        });
    } catch (error) {
        next(error);
    }
});

// Update room preferences
router.put('/:bookingId/preferences', isAuthenticated, async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const { floor, view, bedType, notes } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is authorized
        if (booking.userId.toString() !== req.auth._id) {
            return res.status(403).json({ message: 'Not authorized to modify this booking' });
        }

        // Check if booking can be modified
        if (!['pending', 'confirmed'].includes(booking.status)) {
            return res.status(400).json({ message: 'Preferences cannot be modified in current booking status' });
        }

        // Update preferences
        booking.roomPreferences = {
            floor,
            view,
            bedType,
            notes
        };

        await booking.save();

        res.json({
            message: 'Room preferences updated successfully',
            booking
        });
    } catch (error) {
        next(error);
    }
});

// Admin: Review and process modification requests
router.put('/:bookingId/modifications/:modificationId/review', isAuthenticated, async (req, res, next) => {
    try {
        const { bookingId, modificationId } = req.params;
        const { status, notes } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is admin
        if (req.auth.role !== 'admin') {
            return res.status(403).json({ message: 'Admin access required' });
        }

        const modification = booking.modifications.id(modificationId);
        if (!modification) {
            return res.status(404).json({ message: 'Modification request not found' });
        }

        if (modification.status !== 'pending') {
            return res.status(400).json({ message: 'Modification request has already been processed' });
        }

        // Update modification status
        modification.status = status;
        modification.notes = notes;

        // If approved, apply the changes
        if (status === 'approved') {
            switch (modification.type) {
                case 'dates':
                    booking.checkIn = modification.newValue.checkIn;
                    booking.checkOut = modification.newValue.checkOut;
                    break;
                case 'rooms':
                    booking.numberOfRooms = modification.newValue;
                    break;
                case 'guests':
                    booking.guestDetails = modification.newValue;
                    break;
                case 'special_requests':
                    booking.specialRequests = modification.newValue;
                    break;
            }
        }

        await booking.save();

        res.json({
            message: 'Modification request processed successfully',
            booking
        });
    } catch (error) {
        next(error);
    }
});

// Admin: Review and process early check-in/late check-out requests
router.put('/:bookingId/check-in-out/review', isAuthenticated, async (req, res, next) => {
    try {
        const { bookingId } = req.params;
        const { type, status, notes } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Check if user is admin
        if (req.auth.role !== 'admin') {
            return res.status(403).json({ message: 'Admin access required' });
        }

        const request = type === 'earlyCheckIn' ? booking.earlyCheckIn : booking.lateCheckOut;
        if (!request.requested) {
            return res.status(400).json({ message: 'No request found' });
        }

        if (request.status !== 'pending') {
            return res.status(400).json({ message: 'Request has already been processed' });
        }

        request.status = status;
        request.notes = notes;

        await booking.save();

        res.json({
            message: `${type === 'earlyCheckIn' ? 'Early check-in' : 'Late check-out'} request processed successfully`,
            booking
        });
    } catch (error) {
        next(error);
    }
});

// Get bookings for a specific room type within a date range
router.get('/room/:roomId', async (req, res) => {
    try {
        const { roomId } = req.params;
        const { startDate, endDate } = req.query;

        console.log('Fetching bookings for:', {
            roomId,
            startDate,
            endDate
        });

        const bookings = await RoomBooking.find({
            roomId,
            status: 'confirmed',
            $or: [
                {
                    checkInDate: { $lte: new Date(endDate) },
                    checkOutDate: { $gte: new Date(startDate) }
                }
            ]
        }).sort({ checkInDate: 1 });

        console.log('Found bookings:', bookings);
        res.json(bookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ message: 'Error fetching bookings' });
    }
});

module.exports = router; 