import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Contacto.css';

const API_URL = process.env.REACT_APP_API_URL;

const ContactoForm = ({ onSubmit }) => {
	const [ infoContacto, setInfoContacto ] = useState({
		image: "https://media-cdn.tripadvisor.com/media/photo-s/16/1a/ea/54/hotel-presidente-4s.jpg",
		nombre: "Nombre hotel",
		direct: "Dirección",
		codigoP: "CP",
		telf: "telefono",
		email: "email"
	});
	const [ formData, setFormData ] = useState({
		name: '',
		email: '',
		subject: '',
		message: ''
	});

	useEffect(() => {
		axios.get(`${API_URL}/paginas/contacto`)
			.then((response) => {
				if (response.data && response.data[0]) {
					setInfoContacto(response.data[0]);
				}
			})
			.catch((error) => {
				console.log(error);
			});
	}, []);

	const handleSubmit = (e) => {
		e.preventDefault();
		onSubmit();
		setFormData({ name: '', email: '', subject: '', message: '' });
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	return (
		<div className="contactForm__container">
			<div className="infoHotel__contactFormInfo">
				<img
					src={infoContacto.image || "https://media-cdn.tripadvisor.com/media/photo-s/16/1a/ea/54/hotel-presidente-4s.jpg"}
					alt="hotel"
					className="imageForm__contact"
				/>
				<div className="infoHotel__contactleft">
					<p className="firstP__ContactForm">{infoContacto.nombre || "Nombre hotel"}</p>
					<p className="P__ContactForm">{infoContacto.direct || "Dirección"}</p>
					<p className="P__ContactForm">{infoContacto.codigoP || "CP"}</p>
					<p className="P__ContactForm">{infoContacto.telf || "telefono"}</p>
					<p className="Plast__ContactForm">{infoContacto.email || "email"}</p>
				</div>
			</div>
			<div className="infoHotel__contactForm">
				<form id="contact-form" onSubmit={handleSubmit} className="fg-center">
					<div className="form-group">
						<label htmlFor="name">Nombre</label>
						<input
							type="text"
							name="name"
							value={formData.name}
							onChange={handleChange}
							className="form-control inputSizeController"
							placeholder="Nombre..."
						/>
					</div>
					<div className="form-group">
						<label htmlFor="email">Email</label>
						<input
							type="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							className="form-control inputSizeController"
							aria-describedby="emailHelp"
							placeholder="Email..."
						/>
					</div>
					<div className="form-group">
						<label htmlFor="subject">Asunto</label>
						<input
							type="text"
							name="subject"
							value={formData.subject}
							onChange={handleChange}
							className="form-control inputSizeController"
							placeholder="Asunto..."
						/>
					</div>
					<div className="form-group">
						<label htmlFor="message">Mensaje</label>
						<textarea
							name="message"
							value={formData.message}
							onChange={handleChange}
							className="form-control no-resize inputSizeController"
							rows="5"
							placeholder="Mensaje..."
						/>
					</div>
					<button type="submit" className="btn btn-primary inputSizeController marginTopButton">
						Enviar
					</button>
				</form>
			</div>
		</div>
	);
};

export default ContactoForm;
