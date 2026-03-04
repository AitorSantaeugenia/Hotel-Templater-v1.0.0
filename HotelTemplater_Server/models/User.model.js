const mongoose = require('mongoose');
const { Schema, model } = mongoose;

const userSchema = new Schema({
	email: { 
		type: String, 
		unique: true, 
		required: true,
		trim: true,
		lowercase: true
	},
	password: { 
		type: String, 
		required: true 
	},
	name: { 
		type: String, 
		required: true,
		trim: true
	},
	image: { 
		type: String,
		default: null
	},
	role: {
		type: String,
		enum: ['admin', 'user', 'guest'],
		default: 'guest',
		required: true
	},
	createdAt: {
		type: Date,
		default: Date.now
	},
	lastLogin: {
		type: Date
	}
});

// Método para verificar si el usuario es admin
userSchema.methods.isAdmin = function() {
	return this.role === 'admin';
};

module.exports = model('User', userSchema);
