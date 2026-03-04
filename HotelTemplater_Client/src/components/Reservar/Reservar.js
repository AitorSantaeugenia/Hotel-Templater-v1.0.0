import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import styled from 'styled-components';
import { FaCalendarAlt, FaUser, FaBed } from 'react-icons/fa';
import './Reservar.css';

const BookingSection = styled.section`
	padding: 4rem 2rem;
	background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
	position: relative;
	overflow: hidden;

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80') center/cover;
		opacity: 0.1;
		z-index: 0;
	}
`;

const BookingContainer = styled.div`
	max-width: 1200px;
	margin: 0 auto;
	position: relative;
	z-index: 1;
`;

const BookingHeader = styled.div`
	text-align: center;
	margin-bottom: 3rem;
`;

const BookingTitle = styled.h2`
	font-size: 2.5rem;
	color: #2c3e50;
	margin-bottom: 1rem;
	font-weight: 700;
`;

const BookingSubtitle = styled.p`
	font-size: 1.2rem;
	color: #6c757d;
	max-width: 600px;
	margin: 0 auto;
`;

const BookingForm = styled.form`
	background: white;
	padding: 2rem;
	border-radius: 15px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 1.5rem;
	align-items: end;
`;

const FormGroup = styled.div`
	position: relative;
`;

const FormLabel = styled.label`
	display: block;
	margin-bottom: 0.5rem;
	color: #495057;
	font-weight: 500;
`;

const FormInput = styled.input`
	width: 100%;
	padding: 0.8rem 1rem;
	padding-left: 2.5rem;
	border: 1px solid #dee2e6;
	border-radius: 8px;
	font-size: 1rem;
	transition: all 0.3s ease;

	&:focus {
		outline: none;
		border-color: #e74c3c;
		box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
	}
`;

const IconWrapper = styled.div`
	position: absolute;
	left: 1rem;
	bottom: 0.8rem;
	color: #6c757d;
`;

const SearchButton = styled.button`
	background: #e74c3c;
	color: white;
	border: none;
	padding: 1rem 2rem;
	border-radius: 8px;
	font-size: 1.1rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.3s ease;
	height: 3.5rem;

	&:hover {
		background: #c0392b;
		transform: translateY(-2px);
		box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
	}
`;

const FeaturesGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 2rem;
	margin-top: 4rem;
`;

const FeatureCard = styled.div`
	text-align: center;
	padding: 2rem;
	background: white;
	border-radius: 10px;
	box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
	transition: all 0.3s ease;

	&:hover {
		transform: translateY(-5px);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
	}
`;

const FeatureIcon = styled.div`
	font-size: 2.5rem;
	color: #e74c3c;
	margin-bottom: 1rem;
`;

const FeatureTitle = styled.h3`
	font-size: 1.2rem;
	color: #2c3e50;
	margin-bottom: 0.5rem;
`;

const FeatureDescription = styled.p`
	color: #6c757d;
	font-size: 0.9rem;
`;

function Reservar() {
	const history = useHistory();
	const [formData, setFormData] = useState({
		checkIn: '',
		checkOut: '',
		guests: '2',
		roomType: 'standard'
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		history.push('/rooms');
	};

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		});
	};

	return (
		<BookingSection>
			<BookingContainer>
				<BookingHeader>
					<BookingTitle>Plan Your Stay</BookingTitle>
					<BookingSubtitle>
						Experience luxury and comfort in our carefully curated rooms
					</BookingSubtitle>
				</BookingHeader>

				<BookingForm onSubmit={handleSubmit}>
					<FormGroup>
						<FormLabel>Check-in Date</FormLabel>
						<IconWrapper>
							<FaCalendarAlt />
						</IconWrapper>
						<FormInput
							type="date"
							name="checkIn"
							value={formData.checkIn}
							onChange={handleChange}
							required
						/>
					</FormGroup>

					<FormGroup>
						<FormLabel>Check-out Date</FormLabel>
						<IconWrapper>
							<FaCalendarAlt />
						</IconWrapper>
						<FormInput
							type="date"
							name="checkOut"
							value={formData.checkOut}
							onChange={handleChange}
							required
						/>
					</FormGroup>

					<FormGroup>
						<FormLabel>Guests</FormLabel>
						<IconWrapper>
							<FaUser />
						</IconWrapper>
						<FormInput
							type="number"
							name="guests"
							value={formData.guests}
							onChange={handleChange}
							min="1"
							max="4"
							required
						/>
					</FormGroup>

					<FormGroup>
						<FormLabel>Room Type</FormLabel>
						<IconWrapper>
							<FaBed />
						</IconWrapper>
						<FormInput
							as="select"
							name="roomType"
							value={formData.roomType}
							onChange={handleChange}
							required
						>
							<option value="standard">Standard Room</option>
							<option value="deluxe">Deluxe Room</option>
							<option value="suite">Suite</option>
							<option value="presidential">Presidential Suite</option>
						</FormInput>
					</FormGroup>

					<SearchButton type="submit">
						Search Availability
					</SearchButton>
				</BookingForm>

				<FeaturesGrid>
					<FeatureCard>
						<FeatureIcon>
							<FaBed />
						</FeatureIcon>
						<FeatureTitle>Luxury Rooms</FeatureTitle>
						<FeatureDescription>
							Experience comfort in our elegantly appointed rooms
						</FeatureDescription>
					</FeatureCard>

					<FeatureCard>
						<FeatureIcon>
							<FaUser />
						</FeatureIcon>
						<FeatureTitle>24/7 Service</FeatureTitle>
						<FeatureDescription>
							Our dedicated staff is always ready to assist you
						</FeatureDescription>
					</FeatureCard>

					<FeatureCard>
						<FeatureIcon>
							<FaCalendarAlt />
						</FeatureIcon>
						<FeatureTitle>Flexible Booking</FeatureTitle>
						<FeatureDescription>
							Easy cancellation and modification options
						</FeatureDescription>
					</FeatureCard>
				</FeaturesGrid>
			</BookingContainer>
		</BookingSection>
	);
}

export default Reservar;
