import React from 'react';
import styled from 'styled-components';
import { FaBed, FaUtensils, FaShoppingBag } from 'react-icons/fa';
import './Servicioshotel.css';

const ServicesSection = styled.section`
	padding: 80px 20px;
	background: #fff;
`;

const ServicesContainer = styled.div`
	max-width: 1200px;
	margin: 0 auto;
`;

const SectionTitle = styled.h2`
	text-align: center;
	font-size: 2.5rem;
	color: #2c3e50;
	margin-bottom: 3rem;
	position: relative;
	padding-bottom: 1rem;

	&::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 100px;
		height: 3px;
		background: #e74c3c;
		border-radius: 3px;
	}
`;

const ServicesGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
	gap: 2rem;
`;

const ServiceCard = styled.div`
	background: white;
	border-radius: 15px;
	overflow: hidden;
	box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
	transition: all 0.3s ease;
	position: relative;

	&:hover {
		transform: translateY(-10px);
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);

		.service-image {
			transform: scale(1.05);
		}
	}
`;

const ServiceImage = styled.div`
	height: 250px;
	overflow: hidden;
	position: relative;

	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s ease;
	}
`;

const ServiceIcon = styled.div`
	position: absolute;
	top: 20px;
	right: 20px;
	background: rgba(255, 255, 255, 0.9);
	width: 50px;
	height: 50px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 1.5rem;
	color: #e74c3c;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const ServiceContent = styled.div`
	padding: 2rem;
`;

const ServiceTitle = styled.h3`
	font-size: 1.5rem;
	color: #2c3e50;
	margin-bottom: 1rem;
`;

const ServiceDescription = styled.p`
	color: #7f8c8d;
	line-height: 1.6;
	margin-bottom: 1.5rem;
`;

const ServiceFeatures = styled.ul`
	list-style: none;
	padding: 0;
	margin: 0;
`;

const FeatureItem = styled.li`
	display: flex;
	align-items: center;
	gap: 0.5rem;
	color: #34495e;
	margin-bottom: 0.5rem;
	font-size: 0.9rem;

	&::before {
		content: '•';
		color: #e74c3c;
		font-weight: bold;
	}
`;

const services = [
	{
		title: 'Luxury Rooms',
		description: 'Experience ultimate comfort in our elegantly appointed rooms, featuring premium amenities and stunning city views.',
		image: 'https://images.unsplash.com/photo-1590073242678-8ee3cc97f5f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
		icon: <FaBed />,
		features: [
			'Premium bedding',
			'City views',
			'Smart TV',
			'Mini bar',
			'Free WiFi'
		]
	},
	{
		title: 'Fine Dining',
		description: 'Savor exquisite cuisine in our restaurant, offering a perfect blend of local flavors and international dishes.',
		image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
		icon: <FaUtensils />,
		features: [
			'Local cuisine',
			'International dishes',
			'Wine selection',
			'Outdoor seating',
			'Room service'
		]
	},
	{
		title: 'Shopping Boutique',
		description: 'Discover our curated collection of local crafts, souvenirs, and luxury items in our hotel boutique.',
		image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
		icon: <FaShoppingBag />,
		features: [
			'Local crafts',
			'Luxury items',
			'Hotel souvenirs',
			'Gift wrapping',
			'Personal shopping'
		]
	}
];

const Servicioshotel = () => {
	return (
		<ServicesSection>
			<ServicesContainer>
				<SectionTitle>Our Services</SectionTitle>
				<ServicesGrid>
					{services.map((service, index) => (
						<ServiceCard key={index}>
							<ServiceImage className="service-image">
								<img src={service.image} alt={service.title} />
								<ServiceIcon>{service.icon}</ServiceIcon>
							</ServiceImage>
							<ServiceContent>
								<ServiceTitle>{service.title}</ServiceTitle>
								<ServiceDescription>{service.description}</ServiceDescription>
								<ServiceFeatures>
									{service.features.map((feature, idx) => (
										<FeatureItem key={idx}>{feature}</FeatureItem>
									))}
								</ServiceFeatures>
							</ServiceContent>
						</ServiceCard>
					))}
				</ServicesGrid>
			</ServicesContainer>
		</ServicesSection>
	);
};

export default Servicioshotel;

/*
<div className="card-group">
			<div className="card">
				<img className="card-img-top" src="..." alt="Card image cap" />
				<div className="card-body">
					<h5 className="card-title">Card title</h5>
					<p className="card-text">
						This is a wider card with supporting text below as a natural lead-in to additional content. This
						content is a little bit longer.
					</p>
					<p className="card-text">
						<small className="text-muted">Last updated 3 mins ago</small>
					</p>
				</div>
			</div>
			<div className="card">
				<img className="card-img-top" src="..." alt="Card image cap" />
				<div className="card-body">
					<h5 className="card-title">Card title</h5>
					<p className="card-text">
						This card has supporting text below as a natural lead-in to additional content.
					</p>
					<p className="card-text">
						<small className="text-muted">Last updated 3 mins ago</small>
					</p>
				</div>
			</div>
			<div className="card">
				<img className="card-img-top" src="..." alt="Card image cap" />
				<div className="card-body">
					<h5 className="card-title">Card title</h5>
					<p className="card-text">
						This is a wider card with supporting text below as a natural lead-in to additional content. This
						card has even longer content than the first to show that equal height action.
					</p>
					<p className="card-text">
						<small className="text-muted">Last updated 3 mins ago</small>
					</p>
				</div>
			</div>
		</div>
*/
