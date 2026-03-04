import { useState, useContext } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AuthContext } from './../context/auth.context';
import styled from 'styled-components';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = process.env.REACT_APP_API_URL;

const LoginContainer = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	min-height: 80vh;
	padding: 2rem;
	background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.98) 100%);
	color: #2c3e50;
`;

const LoginTitle = styled.h1`
	font-size: 2.5rem;
	margin-bottom: 1rem;
	color: #2c3e50;
	text-align: center;
`;

const LoginText = styled.p`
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

const LoginForm = styled.form`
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
`;

function LoginPage(props) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [errorMessage, setErrorMessage] = useState('Inserta todos los campos.');

	const { logInUser, setUserData } = useContext(AuthContext);

	const handleEmail = (e) => setEmail(e.target.value);
	const handlePassword = (e) => setPassword(e.target.value);

	const handleLoginSubmit = (e) => {
		e.preventDefault();

		const requestBody = { email, password };

		axios
			.post(`${API_URL}/auth/login`, requestBody)
			.then((response) => {
				const token = response.data.authToken;
				logInUser(token);
				setUserData(response.data.user);
				setErrorMessage('');
				props.history.push('/');
			})
			.catch((error) => {
				const errorDescription = error.response.data.message;
				setErrorMessage(errorDescription);
			});

		toast(`⚠ ${errorMessage}`, {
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
		<LoginContainer>
			<LoginTitle>Login</LoginTitle>
			<LoginText>
				Nuevo en <b>Hotel Templater</b>?, puedes create una cuenta en <Link to={'/signup'}> Sign Up</Link>
			</LoginText>

			<LoginForm onSubmit={handleLoginSubmit}>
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

				<SubmitButton type="submit">
					Login
				</SubmitButton>
			</LoginForm>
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
		</LoginContainer>
	);
}

export default LoginPage;
