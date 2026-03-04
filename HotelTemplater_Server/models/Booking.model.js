const mongoose = require('mongoose');
const { Schema } = mongoose;

const bookingSchema = new Schema({
	roomTypeId: {
		type: Schema.Types.ObjectId,
		ref: 'RoomType',
		required: true
	},
	userId: {
		type: Schema.Types.ObjectId,
		ref: 'User',
		required: true
	},
	checkIn: {
		type: Date,
		required: true
	},
	checkOut: {
		type: Date,
		required: true
	},
	numberOfRooms: {
		type: Number,
		required: true,
		min: 1,
		max: 10
	},
	totalPrice: {
		type: Number,
		required: true
	},
	status: {
		type: String,
		enum: ['pending', 'confirmed', 'checked-in', 'checked-out', 'cancelled', 'no-show'],
		default: 'pending'
	},
	paymentStatus: {
		type: String,
		enum: ['pending', 'paid', 'refunded', 'failed'],
		default: 'pending'
	},
	specialRequests: {
		type: String,
		default: ''
	},
	guestDetails: {
		numberOfGuests: {
			type: Number,
			required: true,
			min: 1
		},
		guestNames: [{
			type: String
		}],
		contactEmail: {
			type: String,
			required: true
		},
		contactPhone: {
			type: String,
			required: true
		}
	},
	cancellationReason: {
		type: String
	},
	notes: {
		type: String
	},
	// New fields for booking modifications
	modifications: [{
		type: {
			type: String,
			enum: ['dates', 'rooms', 'guests', 'special_requests'],
			required: true
		},
		oldValue: Schema.Types.Mixed,
		newValue: Schema.Types.Mixed,
		timestamp: {
			type: Date,
			default: Date.now
		},
		status: {
			type: String,
			enum: ['pending', 'approved', 'rejected'],
			default: 'pending'
		},
		notes: String
	}],
	// New fields for early check-in/late check-out
	earlyCheckIn: {
		requested: {
			type: Boolean,
			default: false
		},
		time: String,
		status: {
			type: String,
			enum: ['pending', 'approved', 'rejected'],
			default: 'pending'
		},
		notes: String
	},
	lateCheckOut: {
		requested: {
			type: Boolean,
			default: false
		},
		time: String,
		status: {
			type: String,
			enum: ['pending', 'approved', 'rejected'],
			default: 'pending'
		},
		notes: String
	},
	// New fields for room preferences
	roomPreferences: {
		floor: {
			type: String,
			enum: ['any', 'ground', 'upper', 'top'],
			default: 'any'
		},
		view: {
			type: String,
			enum: ['any', 'ocean', 'garden', 'city', 'pool'],
			default: 'any'
		},
		bedType: {
			type: String,
			enum: ['any', 'king', 'queen', 'twin', 'suite'],
			default: 'any'
		},
		notes: String
	},
	createdAt: {
		type: Date,
		default: Date.now
	},
	updatedAt: {
		type: Date,
		default: Date.now
	}
}, {
	timestamps: true
});

// Add indexes for better query performance
bookingSchema.index({ roomTypeId: 1 });
bookingSchema.index({ userId: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ checkIn: 1 });
bookingSchema.index({ checkOut: 1 });
bookingSchema.index({ paymentStatus: 1 });

// Add a pre-save middleware to update the updatedAt timestamp
bookingSchema.pre('save', function(next) {
	this.updatedAt = new Date();
	next();
});

// Add validation for check-in and check-out dates
bookingSchema.pre('save', function(next) {
	if (this.checkIn >= this.checkOut) {
		next(new Error('Check-in date must be before check-out date'));
	}
	next();
});

module.exports = mongoose.model('Booking', bookingSchema);
