const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User.model.js');
const config = require('../config/config.js');

const { isAuthenticated } = require('../middleware/jwt.middleware.js');

const router = express.Router();
const saltRounds = 10;

// POST /auth/signup  - Creates a new user in the database
router.post('/signup', (req, res, next) => {
	const { email, password, name, image } = req.body;

	// Check if email or password or name are provided as empty string
	if (email === '' || password === '' || name === '') {
		res.status(400).json({ message: 'Todos los campos necesarios.' });
		return;
	}

	// Use regex to validate the email format
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
	if (!emailRegex.test(email)) {
		res.status(400).json({ message: 'Dirección email no valida.' });
		return;
	}

	// Use regex to validate the password format
	const passwordRegex = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;
	if (!passwordRegex.test(password)) {
		res.status(400).json({
			message: 'Password con número, mayúscula, minúscula y número.'
		});
		return;
	}

	// Check the users collection if a user with the same email already exists
	User.findOne({ email })
		.then((foundUser) => {
			// If the user with the same email already exists, send an error response
			if (foundUser) {
				res.status(400).json({ message: 'El usuario ya existe.' });
				return;
			}

			// If email is unique, proceed to hash the password
			const salt = bcrypt.genSaltSync(saltRounds);
			const hashedPassword = bcrypt.hashSync(password, salt);

			// Create the new user with default role 'user'
			return User.create({ 
				email, 
				password: hashedPassword, 
				name, 
				image: image, 
				role: 'user' // Explicitly set default role
			});
		})
		.then((createdUser) => {
			// Deconstruct the newly created user object to omit the password
			const { email, name, _id, image, role } = createdUser;

			// Create a new object that doesn't expose the password
			const user = { email, name, _id, image, role };

			// Send a json response containing the user object
			res.status(201).json({ user: user, message: 'Usuario registrado.' });
		})
		.catch((err) => {
			console.log(err);
			res.status(500).json({ message: 'Internal Server Error' });
		});
});

// POST  /auth/login - Verifies email and password and returns a JWT
router.post('/login', (req, res, next) => {
	const { email, password } = req.body;

	// Check if email or password are provided as empty string
	if (email === '' || password === '') {
		res.status(400).json({ message: 'Email o password incorrectos.' });
		return;
	}

	// Check the users collection if a user with the same email exists
	User.findOne({ email })
		.then((foundUser) => {
			if (!foundUser) {
				// If the user is not found, send an error response
				res.status(401).json({ message: 'Usuario no encontrado.' });
				return;
			}

			// Compare the provided password with the one saved in the database
			const passwordCorrect = bcrypt.compareSync(password, foundUser.password);

			if (passwordCorrect) {
				// Update last login
				foundUser.lastLogin = new Date();
				foundUser.save();

				// Deconstruct the user object to omit the password
				const { _id, email, name, role, image } = foundUser;

				// Create an object that will be set as the token payload
				const payload = { _id, email, name, role, image };

				// Create and send the token
				const authToken = jwt.sign(payload, config.TOKEN_SECRET, {
					algorithm: 'HS256',
					expiresIn: '6h'
				});

				res.status(200).json({ authToken });
			} else {
				res.status(401).json({ message: 'Usuario no encontrado.' });
			}
		})
		.catch((err) => res.status(500).json({ message: 'Internal Server Error' }));
});

// GET  /auth/verify  -  Used to verify JWT stored on the client
router.get('/verify', isAuthenticated, (req, res, next) => {
	// If JWT token is valid the payload gets decoded by the
	// isAuthenticated middleware and is made available on `req.auth`
	console.log(`req.auth`, req.auth);

	// Send back the token payload object containing the user data
	res.status(200).json({
		_id: req.auth._id,
		email: req.auth.email,
		name: req.auth.name,
		role: req.auth.role,
		image: req.auth.image
	});
});

// PUT /auth/update-profile - Updates the user profile
router.put('/update-profile', isAuthenticated, async (req, res) => {
	try {
		const { name, email, image } = req.body;
		const user = await User.findById(req.auth._id);

		if (!user) {
			return res.status(404).json({ message: 'Usuario no encontrado' });
		}

		// Actualizar los campos
		if (name) user.name = name;
		if (email) user.email = email;
		if (image) user.image = image;

		await user.save();

		// Devolver el usuario actualizado sin la contraseña
		const updatedUser = {
			_id: user._id,
			name: user.name,
			email: user.email,
			image: user.image,
			role: user.role
		};

		res.json({
			message: 'Perfil actualizado correctamente',
			user: updatedUser
		});
	} catch (error) {
		console.error('Error al actualizar el perfil:', error);
		res.status(500).json({ message: 'Error al actualizar el perfil' });
	}
});

// Obtener el perfil del usuario actual
router.get('/profile', isAuthenticated, async (req, res) => {
	try {
		const user = await User.findById(req.auth._id).select('-password');
		res.json(user);
	} catch (error) {
		console.error('Error al obtener el perfil:', error);
		res.status(500).json({ message: 'Error al obtener el perfil' });
	}
});

// Actualizar el perfil del usuario
router.put('/profile', isAuthenticated, async (req, res) => {
	try {
		const { name, email, image } = req.body;
		const user = await User.findById(req.auth._id);

		if (!user) {
			return res.status(404).json({ message: 'Usuario no encontrado' });
		}

		// Actualizar los campos
		if (name) user.name = name;
		if (email) user.email = email;
		if (image) user.image = image;

		await user.save();

		res.json({
			message: 'Perfil actualizado correctamente',
			user: {
				_id: user._id,
				name: user.name,
				email: user.email,
				image: user.image,
				role: user.role
			}
		});
	} catch (error) {
		console.error('Error al actualizar el perfil:', error);
		res.status(500).json({ message: 'Error al actualizar el perfil' });
	}
});

module.exports = router;
