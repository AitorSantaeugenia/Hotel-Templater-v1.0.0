import React from 'react';
import styled from 'styled-components';
import { BsFillStarFill } from 'react-icons/bs';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
import './Infohotel.css';

const HotelContainer = styled.section`
	padding: 80px 20px;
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
		opacity: 0.05;
		z-index: 0;
	}
`;

const ContentWrapper = styled.div`
	max-width: 1200px;
	margin: 0 auto;
	position: relative;
	z-index: 1;
`;

const HotelName = styled.h1`
	font-size: 3.5rem;
	color: #2c3e50;
	margin-bottom: 1rem;
	text-align: center;
	font-weight: 700;
	animation: fadeInDown 1s ease;

	@media (max-width: 768px) {
		font-size: 2.5rem;
	}
`;

const StarsContainer = styled.div`
	display: flex;
	justify-content: center;
	gap: 0.5rem;
	margin-bottom: 1.5rem;
	animation: fadeIn 1s ease;
`;

const Star = styled(BsFillStarFill)`
	color: #f1c40f;
	font-size: 1.5rem;
	filter: drop-shadow(0 2px 4px rgba(241, 196, 15, 0.3));
`;

const Catchphrase = styled.p`
	font-size: 1.5rem;
	color: #34495e;
	text-align: center;
	margin-bottom: 2rem;
	font-weight: 500;
	text-transform: uppercase;
	letter-spacing: 2px;
	animation: fadeInUp 1s ease;

	@media (max-width: 768px) {
		font-size: 1.2rem;
	}
`;

const HotelInfo = styled.div`
	font-size: 1.1rem;
	line-height: 1.8;
	color: #7f8c8d;
	text-align: center;
	max-width: 800px;
	margin: 0 auto 3rem;
	animation: fadeIn 1.2s ease;
`;

const ContactInfo = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 2rem;
	margin-top: 3rem;
	animation: fadeInUp 1.4s ease;
`;

const ContactItem = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;
	padding: 1.5rem;
	background: white;
	border-radius: 10px;
	box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
	transition: transform 0.3s ease;

	&:hover {
		transform: translateY(-5px);
	}
`;

const ContactIcon = styled.div`
	font-size: 1.5rem;
	color: #e74c3c;
`;

const ContactText = styled.div`
	h3 {
		font-size: 1.1rem;
		color: #2c3e50;
		margin-bottom: 0.3rem;
	}

	p {
		color: #7f8c8d;
		font-size: 0.9rem;
	}
`;

const Separator = styled.div`
	width: 100px;
	height: 3px;
	background: #e74c3c;
	margin: 2rem auto;
	border-radius: 3px;
`;

const Infohotel = (props) => {
	return (
		<HotelContainer>
			<ContentWrapper>
				<HotelName>Hotel Catalunya</HotelName>
				<StarsContainer>
					<Star />
					<Star />
					<Star />
					<Star />
					<Star />
				</StarsContainer>
				<Catchphrase>Experience Luxury in the Heart of the City</Catchphrase>
				<HotelInfo>
					Welcome to Hotel Catalunya, where luxury meets comfort. Our carefully curated rooms and exceptional service ensure an unforgettable stay. Located in the heart of the city, we offer the perfect blend of modern amenities and classic elegance.
				</HotelInfo>
				<Separator />
				<ContactInfo>
					<ContactItem>
						<ContactIcon>
							<FaMapMarkerAlt />
						</ContactIcon>
						<ContactText>
							<h3>Location</h3>
							<p>123 Main Street, City Center</p>
						</ContactText>
					</ContactItem>
					<ContactItem>
						<ContactIcon>
							<FaPhone />
						</ContactIcon>
						<ContactText>
							<h3>Phone</h3>
							<p>+1 234 567 890</p>
						</ContactText>
					</ContactItem>
					<ContactItem>
						<ContactIcon>
							<FaEnvelope />
						</ContactIcon>
						<ContactText>
							<h3>Email</h3>
							<p>info@hotelcatalunya.com</p>
						</ContactText>
					</ContactItem>
				</ContactInfo>
			</ContentWrapper>
		</HotelContainer>
	);
};

export default Infohotel;
