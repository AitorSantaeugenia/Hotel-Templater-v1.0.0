//Componentes
import Serviciosreserva from '../components/Serviciosreserva/Serviciosres';
import Mapa from '../components/Mapa/Mapa';
import CarouselSingle from '../components/CaruselSingleContact/CarouselSingleContact';
import ContactForm from '../components/Contacto/Contacto';
import { Spinner } from 'react-bootstrap';
//Axios usage
import axios from 'axios';
//use Effect needed
import { useEffect, useState } from 'react';
//toastify
import { ToastContainer, toast } from 'react-toastify';

const API_URL = process.env.REACT_APP_API_URL;

function Contacto() {
	const [ message, setMessage ] = useState('Email enviado.');
	const [ infoContacto, setInfoContacto ] = useState([]);
	const [ isLoading, setIsLoading ] = useState(false);

	const getAllFromContactoHotel = () => {
		axios
			.get(`${API_URL}/paginas/contacto`)
			.then((response) => {
				setInfoContacto(response.data);
				setIsLoading(true);
			})
			.catch((error) => {
				console.log(error);
				setIsLoading(true);
			});
	};

	useEffect(() => {
		getAllFromContactoHotel();
	}, []);

	const sendEmailToMe = () => {
		toast(`⚠ ${message}`, {
			position: 'top-right',
			autoClose: 5000,
			hideProgressBar: false,
			closeOnClick: true,
			pauseOnHover: true,
			draggable: true,
			progress: undefined
		});
	};

	return (
		<div className="carousel__Div">
			<CarouselSingle />
			{!isLoading ? (
				<Spinner animation="border" role="status" className="margin50__bottom margin50__top">
					<span className="visually-hidden">Loading...</span>
				</Spinner>
			) : (
				<ContactForm onSubmit={sendEmailToMe} />
			)}
			<ToastContainer
				position="top-right"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
			/>
			<Serviciosreserva />
			<Mapa />
		</div>
	);
}

export default Contacto;
