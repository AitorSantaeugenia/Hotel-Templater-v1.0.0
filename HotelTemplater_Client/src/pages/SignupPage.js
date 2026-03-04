import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import UploadService from '../services/upload.service';
import { Button, Spinner } from 'react-bootstrap';
import styled from 'styled-components';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = process.env.REACT_APP_API_URL;

const SignupContainer = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	min-height: 80vh;
	padding: 2rem;
	background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.98) 100%);
	color: #2c3e50;
`;

const SignupTitle = styled.h1`
	font-size: 2.5rem;
	margin-bottom: 1rem;
	color: #2c3e50;
	text-align: center;
`;

const SignupText = styled.p`
	margin-bottom: 2rem;
	color: #2c3e50;
	font-size: 1.1rem;
	text-align: center;

	a {
		color: #e74c3c;
		text-decoration: none;
		transition: color 0.3s ease;

		&:hover {
			color: #c0392b;
		}
	}
`;

const SignupForm = styled.form`
	width: 100%;
	max-width: 400px;
	padding: 2rem;
	background: white;
	border-radius: 10px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
`;

const FormGroup = styled.div`
	margin-bottom: 1.5rem;
`;

const Label = styled.label`
	display: block;
	margin-bottom: 0.5rem;
	color: #2c3e50;
	font-size: 0.9rem;
	font-weight: 500;
`;

const Input = styled.input`
	width: 100%;
	padding: 0.8rem 1rem;
	border: 1px solid #ddd;
	border-radius: 8px;
	font-size: 0.95rem;
	background: white;
	color: #2c3e50;
	transition: all 0.3s ease;

	&::placeholder {
		color: #95a5a6;
	}

	&:focus {
		outline: none;
		border-color: #e74c3c;
		box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
	}
`;

const SubmitButton = styled.button`
	width: 100%;
	padding: 0.8rem;
	background: #e74c3c;
	color: white;
	border: none;
	border-radius: 8px;
	font-size: 1rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s ease;

	&:hover {
		background: #c0392b;
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
	}

	&:disabled {
		background: #95a5a6;
		cursor: not-allowed;
		transform: none;
		box-shadow: none;
	}
`;

const AvatarPreview = styled.div`
	margin-top: 1rem;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1rem;

	img {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		object-fit: cover;
	}
`;

function SignupPage(props) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [name, setName] = useState('');
	const [errorMessage, setErrorMessage] = useState('Inserta todos los campos.');
	const [image, setImage] = useState('');
	const [isLoading, setIsLoading] = useState(false);

	const handleEmail = (e) => setEmail(e.target.value);
	const handlePassword = (e) => setPassword(e.target.value);
	const handleName = (e) => setName(e.target.value);

	const handleInputFile = (e) => {
		const file = e.target.files[0];
		if (!file) return;

		// Validar el tipo de archivo
		if (!file.type.startsWith('image/')) {
			toast.error('Por favor, selecciona un archivo de imagen válido');
			return;
		}

		// Validar el tamaño del archivo (máximo 5MB)
		if (file.size > 5 * 1024 * 1024) {
			toast.error('La imagen no debe superar los 5MB');
			return;
		}

		setIsLoading(true);

		const upload = new UploadService();
		let formData = new FormData();
		formData.append('file', file);

		upload.fileUpload(formData)
			.then((response) => {
				setIsLoading(false);
				if (response.data && response.data.image) {
					console.log('Image uploaded successfully:', response.data.image); // Para debugging
					setImage(response.data.image);
				} else {
					throw new Error('No se recibió la URL de la imagen');
				}
			})
			.catch((err) => {
				setIsLoading(false);
				console.error('Error al subir la imagen:', err);
				toast.error(err.response?.data?.message || 'Error al subir la imagen. Por favor, intenta de nuevo.');
			});
	};

	const handleSignupSubmit = (e) => {
		e.preventDefault();

		// Validaciones básicas
		if (!email || !password || !name) {
			setErrorMessage('Por favor, completa todos los campos obligatorios');
			toast.error('Por favor, completa todos los campos obligatorios');
			return;
		}

		// Validación de email
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			setErrorMessage('Por favor, introduce un email válido');
			toast.error('Por favor, introduce un email válido');
			return;
		}

		// Validación de contraseña
		if (password.length < 6) {
			setErrorMessage('La contraseña debe tener al menos 6 caracteres');
			toast.error('La contraseña debe tener al menos 6 caracteres');
			return;
		}

		// Crear el objeto de usuario con la imagen
		const requestBody = { 
			email, 
			password, 
			name, 
			image: image || 'https://via.placeholder.com/150' // URL por defecto si no hay imagen
		};

		console.log('Sending signup request with:', requestBody); // Para debugging

		axios.post(`${API_URL}/auth/signup`, requestBody)
			.then(() => {
				toast.success('Registro exitoso');
				props.history.push('/login');
			})
			.catch((error) => {
				const errorDescription = error.response?.data?.message || 'Error al registrar el usuario';
				setErrorMessage(errorDescription);
				toast.error(errorDescription);
			});
	};

	return (
		<SignupContainer>
			<SignupTitle>Sign Up</SignupTitle>
			<SignupText>
				Ya tienes una cuenta de <b>Hotel Templater</b>?, inicia sesión en <Link to={'/login'}> Login</Link>
			</SignupText>

			<SignupForm onSubmit={handleSignupSubmit}>
				<FormGroup>
					<Label>Email:</Label>
					<Input
						type="text"
						name="email"
						value={email}
						onChange={handleEmail}
						placeholder="Email..."
					/>
				</FormGroup>

				<FormGroup>
					<Label>Password:</Label>
					<Input
						type="password"
						name="password"
						value={password}
						onChange={handlePassword}
						placeholder="Password..."
					/>
				</FormGroup>

				<FormGroup>
					<Label>Name:</Label>
					<Input
						type="text"
						name="name"
						value={name}
						onChange={handleName}
						placeholder="Name..."
					/>
				</FormGroup>

				<FormGroup>
					<Label>Avatar:</Label>
					<Input 
						type="file" 
						name="file" 
						onChange={handleInputFile}
						accept="image/*"
					/>
					<AvatarPreview>
						{image && <img src={image} alt="avatar" />}
					</AvatarPreview>
				</FormGroup>

				<SubmitButton type="submit" disabled={isLoading}>
					{isLoading ? (
						<>
							<Spinner as="span" animation="grow" size="sm" role="status" aria-hidden="true" />
							{' '}Loading...
						</>
					) : (
						'Sign Up'
					)}
				</SubmitButton>
			</SignupForm>

			{errorMessage && (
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
			)}
		</SignupContainer>
	);
}

export default SignupPage;
