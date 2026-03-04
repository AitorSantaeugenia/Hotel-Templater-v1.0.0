const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const roomSchema = new Schema({
	// Basic Information
	roomNumber: {
		type: String,
		required: true,
		unique: true
	},
	name: {
		type: String,
		required: true
	},
	description: {
		type: String,
		required: true
	},
	
	// Room Details
	type: {
		type: String,
		required: true,
		enum: ['Standard', 'Deluxe', 'Suite', 'Presidential Suite', 'Family Room', 'Single Room', 'Double Room']
	},
	floor: {
		type: Number,
		required: true
	},
	size: {
		type: Number,  // in square meters
		required: true
	},
	maxGuests: {
		type: Number,
		required: true
	},
	bedType: {
		type: String,
		required: true,
		enum: ['Single', 'Double', 'Queen', 'King', 'Twin', 'Sofa Bed']
	},
	viewType: {
		type: String,
		required: true,
		enum: ['City View', 'Ocean View', 'Garden View', 'Mountain View', 'Pool View', 'No View']
	},
	
	// Pricing
	basePrice: {
		type: Number,
		required: true
	},
	weekendPrice: {
		type: Number
	},
	holidayPrice: {
		type: Number
	},
	
	// Status and Availability
	status: {
		type: String,
		required: true,
		enum: ['Available', 'Occupied', 'Maintenance', 'Cleaning', 'Reserved'],
		default: 'Available'
	},
	isActive: {
		type: Boolean,
		default: true
	},
	
	// Features and Amenities
	amenities: [{
		type: String,
		enum: [
			'WiFi',
			'Air Conditioning',
			'Heating',
			'TV',
			'Mini Bar',
			'Safe',
			'Balcony',
			'Ocean View',
			'Mountain View',
			'City View',
			'Pool View',
			'Garden View',
			'Kitchen',
			'Living Room',
			'Dining Area',
			'Work Desk',
			'Hair Dryer',
			'Iron',
			'Coffee Maker',
			'Refrigerator',
			'Microwave',
			'Room Service',
			'Laundry Service',
			'Concierge Service',
			'Parking',
			'Accessibility Features'
		]
	}],
	
	// Images
	images: [{
		url: String,
		caption: String,
		isMain: {
			type: Boolean,
			default: false
		}
	}],
	
	// Additional Information
	specialNotes: {
		type: String
	},
	houseRules: [{
		type: String
	}],
	
	// Metadata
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
roomSchema.index({ roomNumber: 1 });
roomSchema.index({ type: 1 });
roomSchema.index({ status: 1 });
roomSchema.index({ isActive: 1 });

// Add a pre-save middleware to update the updatedAt timestamp
roomSchema.pre('save', function(next) {
	this.updatedAt = new Date();
	next();
});

module.exports = model('Room', roomSchema);
