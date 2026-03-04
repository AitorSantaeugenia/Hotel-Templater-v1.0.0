import React from 'react';
import styled from 'styled-components';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { BsFillStarFill } from 'react-icons/bs';
import { FaQuoteLeft } from 'react-icons/fa';
import './Comentarios.css';

const TestimonialsSection = styled.section`
	padding: 60px 20px;
	background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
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

const TestimonialCard = styled.div`
	background: white;
	border-radius: 15px;
	padding: 1.5rem;
	margin: 1rem;
	box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
	transition: transform 0.3s ease;
	height: 100%;
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
	max-height: 400px;

	&:hover {
		transform: translateY(-5px);
	}
`;

const QuoteIcon = styled(FaQuoteLeft)`
	font-size: 1.5rem;
	color: #e74c3c;
	margin-bottom: 0.5rem;
	opacity: 0.5;
`;

const UserImage = styled.img`
	width: 100px;
	height: 100px;
	border-radius: 50%;
	object-fit: cover;
	object-position: center top;
	margin-bottom: 1rem;
	border: 3px solid #e74c3c;
	flex-shrink: 0;
`;

const StarsContainer = styled.div`
	display: flex;
	gap: 0.3rem;
	margin-bottom: 0.5rem;
`;

const Star = styled(BsFillStarFill)`
	color: #f1c40f;
	font-size: 1rem;
`;

const TestimonialText = styled.p`
	font-size: 1rem;
	line-height: 1.6;
	color: #7f8c8d;
	margin-bottom: 1rem;
	font-style: italic;
	max-height: 120px;
	overflow-y: auto;
`;

const UserName = styled.h4`
	font-size: 1.2rem;
	color: #2c3e50;
	margin-bottom: 0.5rem;
`;

const UserLocation = styled.p`
	color: #95a5a6;
	font-size: 0.9rem;
`;

const testimonials = [
	{
		name: "Sarah Johnson",
		location: "New York, USA",
		rating: 5,
		text: "Our stay at Hotel Catalunya was absolutely perfect. The rooms were luxurious, the service was impeccable, and the location couldn't be better. We'll definitely be back!",
		image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
	},
	{
		name: "Michael Chen",
		location: "London, UK",
		rating: 5,
		text: "The attention to detail and the level of service at this hotel is outstanding. From the moment we arrived, we felt like VIP guests. The amenities are top-notch!",
		image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
	},
	{
		name: "Emma Rodriguez",
		location: "Madrid, Spain",
		rating: 5,
		text: "What a beautiful hotel! The architecture, the decor, and the atmosphere are all perfect. The staff went above and beyond to make our stay memorable.",
		image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
	}
];

const Comentarios = () => {
	return (
		<TestimonialsSection>
			<SectionTitle>Guest Reviews</SectionTitle>
			<Carousel
				showArrows={true}
				showIndicators={true}
				showStatus={false}
				showThumbs={false}
				infiniteLoop
				autoPlay
				interval={5000}
				className="testimonials-carousel"
			>
				{testimonials.map((testimonial, index) => (
					<TestimonialCard key={index}>
						<QuoteIcon />
						<UserImage src={testimonial.image} alt={testimonial.name} className="testimonial-avatar" />
						<StarsContainer>
							{[...Array(testimonial.rating)].map((_, i) => (
								<Star key={i} />
							))}
						</StarsContainer>
						<TestimonialText>{testimonial.text}</TestimonialText>
						<UserName>{testimonial.name}</UserName>
						<UserLocation>{testimonial.location}</UserLocation>
					</TestimonialCard>
				))}
			</Carousel>
		</TestimonialsSection>
	);
};

export default Comentarios;
