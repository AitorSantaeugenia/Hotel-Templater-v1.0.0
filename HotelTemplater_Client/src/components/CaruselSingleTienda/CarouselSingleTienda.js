import React from 'react';
import styled from 'styled-components';

const HeroSection = styled.div`
	position: relative;
	height: 500px;
	width: 100%;
	overflow: hidden;
`;

const HeroImage = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-image: url('https://media.cntraveler.com/photos/5e4e7ed7e1c50d00081ac735/master/w_1600%2Cc_limit/TheAlida_KeepShop-MakeReady-2020.jpg');
	background-size: cover;
	background-position: center;
	background-repeat: no-repeat;
	filter: brightness(0.7);
`;

const ContentOverlay = styled.div`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	text-align: center;
	padding: 0 2rem;
	z-index: 2;
`;

const TextContainer = styled.div`
	background: linear-gradient(
		to bottom,
		rgba(0, 0, 0, 0.8) 0%,
		rgba(0, 0, 0, 0.6) 50%,
		rgba(0, 0, 0, 0.8) 100%
	);
	padding: 2rem 3rem;
	border-radius: 10px;
	box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
	animation: fadeIn 1s ease-out;
	max-width: 800px;
	width: 90%;

	@media (max-width: 768px) {
		padding: 1.5rem;
		width: 95%;
	}
`;

const MainTitle = styled.h1`
	font-size: 3.5rem;
	font-weight: 700;
	margin-bottom: 1rem;
	text-transform: uppercase;
	letter-spacing: 2px;
	color: white;
	text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

	@media (max-width: 768px) {
		font-size: 2.5rem;
	}
`;

const SubTitle = styled.p`
	font-size: 1.5rem;
	font-weight: 300;
	line-height: 1.6;
	color: white;
	text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);

	@media (max-width: 768px) {
		font-size: 1.2rem;
	}
`;

function CarouselSingle() {
	return (
		<HeroSection>
			<HeroImage />
			<ContentOverlay>
				<TextContainer>
					<MainTitle>Boutique Hotel</MainTitle>
					<SubTitle>Descubre nuestra exclusiva selección de productos y servicios premium</SubTitle>
				</TextContainer>
			</ContentOverlay>
		</HeroSection>
	);
}

export default CarouselSingle;
