const express = require('express');
//require hotel model
const Hotel = require('../models/Hotel.model');
const { isAuthenticated, isAdmin } = require('../middleware/jwt.middleware');

const router = express.Router();

//  POST /dashboard - Create a new Hotel
router.post('/dashboard', isAuthenticated, isAdmin, (req, res, next) => {
	const {
		nombre,
		stars,
		info,
		catchPhrase,
		catchTwo,
		direct,
		codigoP,
		telf,
		email,
		latitud,
		altitud,
		logo,
		image,
		otherImage
	} = req.body;

	Hotel.create({
		nombre,
		stars,
		info,
		catchPhrase,
		catchTwo,
		direct,
		codigoP,
		telf,
		email,
		latitud,
		altitud,
		logo,
		image,
		otherImage
	})
		.then((response) => res.json(response))
		.catch((err) => res.json(err));
});

//  GET /dashboard -  Retrieves all of the hotel
router.get('/dashboard', isAuthenticated, isAdmin, (req, res, next) => {
	Hotel.find()
		.then((hotel) => {
			res.json(hotel);
			//console.log(tienda);
		})
		.catch((err) => res.json(err));
});

//  GET /dashboard/:id -  Retrieves a specific hotel by id
router.get('/dashboard/:id', isAuthenticated, isAdmin, (req, res, next) => {
	Hotel.findById(req.params.id)
		.then((hotel) => {
			res.json(hotel);
		})
		.catch((err) => res.json(err));
});

// PUT  /dashboard/:id  -  Updates a specific hotel by id
router.put('/dashboard/:id', isAuthenticated, isAdmin, (req, res, next) => {
	Hotel.findByIdAndUpdate(req.params.id, req.body, { new: true })
		.then((hotel) => {
			res.json(hotel);
		})
		.catch((err) => res.json(err));
});

// DELETE  /dashboard/:id  -  Deletes a specific hotel by id
router.delete('/dashboard/:id', isAuthenticated, isAdmin, (req, res, next) => {
	Hotel.findByIdAndDelete(req.params.id)
		.then((hotel) => {
			res.json(hotel);
		})
		.catch((err) => res.json(err));
});

module.exports = router;
