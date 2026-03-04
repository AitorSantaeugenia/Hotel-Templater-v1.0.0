import React, { useState, useEffect } from 'react';
import './ReservarBuscador.css';
//history
import { useHistory } from 'react-router-dom';
import styled from 'styled-components';
import { FaCalendarAlt, FaUser, FaBed, FaSearch } from 'react-icons/fa';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';

const API_URL = process.env.REACT_APP_API_URL;

const SearchContainer = styled.div`
	background: linear-gradient(135deg, rgba(33, 37, 41, 0.95) 0%, rgba(33, 37, 41, 0.98) 100%);
	padding: 1.5rem;
	color: white;
	border-radius: 10px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
	margin: 0 auto;
	max-width: 1200px;
`;

const SearchForm = styled.form`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 1rem;
	align-items: end;
`;

const FormGroup = styled.div`
	position: relative;
`;

const FormLabel = styled.label`
	display: block;
	margin-bottom: 0.5rem;
	color: #e9ecef;
	font-size: 0.9rem;
	font-weight: 500;
`;

const FormInput = styled.input`
	width: 100%;
	padding: 0.8rem 1rem;
	${props => props.type !== 'date' && `
		padding-left: 2.5rem;
	`}
	border: 1px solid rgba(255, 255, 255, 0.1);
	border-radius: 8px;
	font-size: 0.95rem;
	background: rgba(255, 255, 255, 0.1);
	color: white;
	transition: all 0.3s ease;
	${props => props.type === 'date' && `
		text-align: center;
	`}

	&::placeholder {
		color: rgba(255, 255, 255, 0.6);
	}

	&.reservar-number-input:focus {
		outline: none;
		border-color: #e74c3c;
		background: rgba(255, 255, 255, 0.15);
	}
`;

const IconWrapper = styled.div`
	position: absolute;
	left: 1rem;
	bottom: 0.8rem;
	color: rgba(255, 255, 255, 0.6);
`;

const SearchButton = styled.button`
	background: #e74c3c;
	color: white;
	border: none;
	padding: 0.8rem 1.5rem;
	border-radius: 8px;
	font-size: 1rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s ease;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	height: 3.5rem;

	&:hover {
		background: #c0392b;
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
	}
`;

const ErrorMessage = styled.div`
	color: #e74c3c;
	font-size: 0.6rem;
	margin-top: 0.25rem;
	position: absolute;
	bottom: -1.2rem;
`;

const FormSelect = styled.select`
	width: 100%;
	padding: 0.8rem 1rem;
	padding-left: 2.5rem;
	border: 1px solid rgba(255, 255, 255, 0.1);
	border-radius: 8px;
	font-size: 0.95rem;
	background: rgba(255, 255, 255, 0.1);
	color: white;
	transition: all 0.3s ease;
	appearance: none;
	cursor: pointer;

	&.reservar-select:focus {
		outline: none;
		border-color: #e74c3c;
		background: rgba(255, 255, 255, 0.15);
	}

	&.reservar-select option {
		background: #212529;
		color: white;
	}
`;

function ReservarBuscador({ selectedRoomTypeFromCard }) {
	const history = useHistory();
	
	// Get today's and tomorrow's dates in YYYY-MM-DD format
	const today = new Date();
	const tomorrow = new Date(today);
	tomorrow.setDate(tomorrow.getDate() + 1);
	
	const [formData, setFormData] = useState({
		checkIn: today.toISOString().split('T')[0],
		checkOut: tomorrow.toISOString().split('T')[0],
		guests: '2',
		roomType: ''
	});
	const [errors, setErrors] = useState({});
	const [touched, setTouched] = useState({
		checkIn: false,
		checkOut: false,
		guests: false,
		roomType: false
	});
	const [isLoading, setIsLoading] = useState(false);
	const [availableDates, setAvailableDates] = useState({
		minDate: new Date().toISOString().split('T')[0],
		maxDate: new Date(new Date().setMonth(new Date().getMonth() + 6)).toISOString().split('T')[0]
	});
	const [roomTypes, setRoomTypes] = useState([]);
	const [isMounted, setIsMounted] = useState(false);
	const [isLoadingRoomTypes, setIsLoadingRoomTypes] = useState(true);
	const [error, setError] = useState('');

	useEffect(() => {
		setIsMounted(true);
		return () => setIsMounted(false);
	}, []);

	useEffect(() => {
		if (!isMounted) return;

		const fetchRoomTypes = async () => {
			try {
				const response = await axios.get(`${API_URL}/room-types`, {
					headers: {
						'Content-Type': 'application/json'
					}
				});
				if (response.data && Array.isArray(response.data)) {
					setRoomTypes(response.data);
					const firstValue = response.data.length > 0
						? (typeof response.data[0] === 'string' ? response.data[0] : (response.data[0].name || response.data[0].type || response.data[0]._id))
						: '';
					setFormData(prev => (firstValue && !prev.roomType ? { ...prev, roomType: firstValue } : prev));
				} else {
					setError('Error al cargar los tipos de habitación');
				}
			} catch (error) {
				console.error('Error fetching room types:', error);
				if (error.response && error.response.status === 401) {
					setError('No autorizado para ver los tipos de habitación');
				} else {
					setError('Error al cargar los tipos de habitación');
				}
			} finally {
				setIsLoadingRoomTypes(false);
			}
		};

		fetchRoomTypes();
	}, [isMounted]);

	// Sync room type select when a card is clicked on /habitaciones
	useEffect(() => {
		if (!selectedRoomTypeFromCard) return;
		setFormData(prev => ({ ...prev, roomType: selectedRoomTypeFromCard }));
	}, [selectedRoomTypeFromCard]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setTouched(prev => ({ ...prev, [name]: true }));
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			if (!formData.checkIn || !formData.checkOut) {
				toast.error('Please select both check-in and check-out dates');
				return;
			}

			// Redirect to availability calendar with search parameters
			history.push(`/availability-calendar?checkIn=${formData.checkIn}&checkOut=${formData.checkOut}&guests=${formData.guests}&roomType=${formData.roomType}`);
		} catch (error) {
			console.error('Error:', error);
			toast.error('An error occurred while processing your request');
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<SearchContainer>
			<SearchForm onSubmit={handleSubmit}>
				<FormGroup>
					<IconWrapper>
						<FaCalendarAlt />
					</IconWrapper>
					<FormInput
						type="date"
						name="checkIn"
						value={formData.checkIn}
						onChange={handleChange}
						min={availableDates.minDate}
						max={availableDates.maxDate}
						required
					/>
				</FormGroup>

				<FormGroup>
					<IconWrapper>
						<FaCalendarAlt />
					</IconWrapper>
					<FormInput
						type="date"
						name="checkOut"
						value={formData.checkOut}
						onChange={handleChange}
						min={formData.checkIn || availableDates.minDate}
						max={availableDates.maxDate}
						required
					/>
				</FormGroup>

				<FormGroup>
					<IconWrapper>
						<FaUser />
					</IconWrapper>
					<FormSelect
						name="guests"
						value={formData.guests}
						onChange={handleChange}
						required
					>
						<option key="guest-1" value="1">1 Guest</option>
						<option key="guest-2" value="2">2 Guests</option>
						<option key="guest-3" value="3">3 Guests</option>
						<option key="guest-4" value="4">4 Guests</option>
					</FormSelect>
				</FormGroup>

				<FormGroup>
					<IconWrapper>
						<FaBed />
					</IconWrapper>
					<FormSelect
						name="roomType"
						value={formData.roomType}
						onChange={handleChange}
						required
					>
						{isLoadingRoomTypes ? (
							<option key="loading-room-types" value="" disabled>Loading room types...</option>
						) : roomTypes.length > 0 ? (
							roomTypes.map((item, index) => {
								const value = typeof item === 'string' ? item : (item.name || item.type || item._id || '');
								const label = typeof item === 'string' ? item : (item.name || item.type || String(item._id));
								return (
									<option key={`room-type-${value}-${index}`} value={value}>
										{label}
									</option>
								);
							})
						) : (
							<option key="no-room-types" value="" disabled>No room types available</option>
						)}
					</FormSelect>
				</FormGroup>

				<SearchButton type="submit" disabled={isLoading}>
					{isLoading ? 'Searching...' : 'Search Availability'}
				</SearchButton>
			</SearchForm>
			<ToastContainer />
		</SearchContainer>
	);
}

export default ReservarBuscador;
