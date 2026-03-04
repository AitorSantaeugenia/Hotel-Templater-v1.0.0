import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import styled from 'styled-components';
import './Carousel.css';

const CarouselContainer = styled.div`
	position: relative;
	width: 100%;
	height: 80vh;
	min-height: 400px;
	overflow: hidden;

	@media (max-width: 768px) {
		height: 70vh;
		min-height: 320px;
	}

	.carousel {
		height: 100%;
	}
	.carousel .slider {
		height: 100%;
	}
	.carousel .slide {
		background: #000;
		height: 80vh;
		min-height: 400px;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.carousel .slide > div {
		width: 100%;
		height: 100%;
		position: relative;
	}
	@media (max-width: 768px) {
		.carousel .slide {
			height: 70vh;
			min-height: 320px;
		}
	}
	.carousel .slide img {
		width: 100%;
		height: 100%;
		min-height: 80vh;
		object-fit: cover;
		object-position: center;
		display: block;
		filter: brightness(0.75);
	}
	@media (max-width: 768px) {
		.carousel .slide img {
			min-height: 70vh;
		}
	}
`;

const SlideCaption = styled.div`
	position: absolute;
	bottom: 0;
	left: 0;
	right: 0;
	text-align: center;
	width: 100%;
	padding: 1.5rem 1rem 2rem;
	background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.6) 60%, transparent 100%);
	pointer-events: auto;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: flex-end;

	@media (max-width: 768px) {
		padding: 1rem 0.75rem 1.5rem;
	}
`;

const CarouselTitle = styled.h3`
	font-size: clamp(1.5rem, 5vw, 3rem);
	font-weight: 700;
	margin: 0 0 0.5rem;
	color: white;
	text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.8);
	animation: fadeInDown 0.6s ease;

	@media (max-width: 768px) {
		font-size: 1.35rem;
		margin-bottom: 0.25rem;
	}
`;

const CarouselDescription = styled.p`
	font-size: clamp(0.9rem, 2.5vw, 1.25rem);
	color: rgba(255, 255, 255, 0.95);
	text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
	margin: 0 0 1rem;
	max-width: 520px;
	animation: fadeInUp 0.6s ease;

	@media (max-width: 768px) {
		font-size: 0.9rem;
		margin-bottom: 0.75rem;
		line-height: 1.4;
	}
`;

const SlideWrapper = styled.div`
	position: relative;
	width: 100%;
	height: 100%;
`;

const CarouselButton = styled.button`
	background: #e74c3c;
	color: white;
	border: none;
	padding: 0.75rem 1.5rem;
	font-size: clamp(0.9rem, 2vw, 1.1rem);
	border-radius: 6px;
	cursor: pointer;
	transition: all 0.25s ease;
	animation: fadeIn 0.8s ease;

	&:hover {
		background: #c0392b;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
	}

	@media (max-width: 768px) {
		padding: 0.6rem 1.2rem;
		font-size: 0.9rem;
	}
`;

const carouselItems = [
	{
		image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
		title: "Welcome to Hotel Catalunya",
		description: "Experience luxury and comfort in the heart of the city",
		buttonText: "Book Now",
		buttonLink: "/rooms"
	},
	{
		image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
		title: "Luxury Suites",
		description: "Discover our premium rooms with stunning city views",
		buttonText: "View Rooms",
		buttonLink: "/rooms"
	},
	{
		image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
		title: "Exclusive Amenities",
		description: "Enjoy our world-class facilities and services",
		buttonText: "Explore",
		buttonLink: "/services"
	}
];

function DemoCarousel() {
	return (
		<CarouselContainer>
			<Carousel
				showArrows={true}
				showIndicators={true}
				showStatus={false}
				showThumbs={false}
				infiniteLoop
				autoPlay
				interval={5000}
				className="background__Carousel"
			>
				{carouselItems.map((item, index) => (
					<SlideWrapper key={index}>
						<img src={item.image} alt={`Slide ${index + 1}`} />
						<SlideCaption className="legend">
							<CarouselTitle>{item.title}</CarouselTitle>
							<CarouselDescription>{item.description}</CarouselDescription>
							<CarouselButton onClick={() => window.location.href = item.buttonLink}>
								{item.buttonText}
							</CarouselButton>
						</SlideCaption>
					</SlideWrapper>
				))}
			</Carousel>
		</CarouselContainer>
	);
}

export default DemoCarousel;

/*
		<Container>
			<Carousel>
				<div>
					<img
						src="https://media-cdn.tripadvisor.com/media/photo-s/16/1a/ea/54/hotel-presidente-4s.jpg"
						alt="Hotel"
					/>
				</div>
				<div>
					<img
						src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/a1/d2/af/hotel-r-de-paris.jpg?w=900&h=-1&s=1"
						alt="Hotel"
					/>
				</div>
				<div>
					<img
						src="https://storage.googleapis.com/static-content-hc/sites/default/files/cataloina_porto_doble_balcon2_2.jpg"
						alt="Hotel"
					/>
				</div>
			</Carousel>
		</Container>


				<Carousel slide={false} fade={false}>
			<Carousel.Item>
				<img
					className="d-block w-100"
					src="https://media-cdn.tripadvisor.com/media/photo-s/16/1a/ea/54/hotel-presidente-4s.jpg"
					alt="First slide"
				/>
				<Carousel.Caption>
					<h3>First slide label</h3>
					<p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
				</Carousel.Caption>
			</Carousel.Item>
			<Carousel.Item>
				<img
					className="d-block w-100"
					src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/a1/d2/af/hotel-r-de-paris.jpg?w=900&h=-1&s=1"
					alt="Second slide"
				/>

				<Carousel.Caption>
					<h3>Second slide label</h3>
					<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
				</Carousel.Caption>
			</Carousel.Item>
			<Carousel.Item>
				<img
					className="d-block w-100"
					src="https://storage.googleapis.com/static-content-hc/sites/default/files/cataloina_porto_doble_balcon2_2.jpg"
					alt="Third slide"
				/>

				<Carousel.Caption>
					<h3>Third slide label</h3>
					<p>Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
				</Carousel.Caption>
			</Carousel.Item>
		</Carousel>
*/
