const router = require('express').Router();
const Hotel = require('../models/Hotel.model');
const multer = require('../config/cloudinary-config');

router.get('/', (req, res, next) => {
	Hotel.find()
		.then((hotel) => {
			res.json(hotel);
			//console.log(hotel);
		})
		.catch((err) => res.json(err));
	//res.json('All good in here');
});

router.post('/upload', multer.single('file'), (req, res) => {
	console.log('Received upload request');
	console.log('Request body:', req.body);
	console.log('Request file:', req.file);

	if (!req.file) {
		console.log('No file in request');
		return res.status(400).json({ message: 'No file uploaded' });
	}

	try {
		console.log('File uploaded successfully:', req.file);
		// Asegurarnos de que la URL de la imagen esté en el formato correcto
		const image = req.file.path || req.file.secure_url;
		console.log('Image:', image);

		if (!image) {
			throw new Error('No se pudo obtener la URL de la imagen');
		}
		res.json({ 
			success: true,
			image: image,
			message: 'Imagen subida correctamente'
		});
	} catch (error) {
		console.error('Error processing upload:', error);
		res.status(500).json({ 
			success: false,
			message: 'Error processing file upload',
			error: error.message 
		});
	}
});

module.exports = router;
