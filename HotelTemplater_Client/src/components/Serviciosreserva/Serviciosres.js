import React from 'react';
import styled from 'styled-components';
import { BsFillCheckCircleFill, BsHandThumbsUpFill, BsFillCalendar2WeekFill, BsCashCoin } from 'react-icons/bs';

const BenefitsSection = styled.section`
	padding: 60px 20px;
	background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
`;

const SectionTitle = styled.h2`
	text-align: center;
	font-size: 2rem;
	color: #2c3e50;
	margin-bottom: 2rem;
	position: relative;
	padding-bottom: 0.5rem;
	text-transform: uppercase;
	letter-spacing: 2px;

	&::after {
		content: '';
		position: absolute;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 60px;
		height: 2px;
		background: #e74c3c;
		border-radius: 2px;
	}
`;

const BenefitsGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 2rem;
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 20px;
`;

const BenefitCard = styled.div`
	background: white;
	border-radius: 12px;
	padding: 2rem;
	text-align: center;
	box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
	transition: transform 0.3s ease, box-shadow 0.3s ease;

	&:hover {
		transform: translateY(-5px);
		box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
	}
`;

const BenefitIcon = styled.div`
	font-size: 2.5rem;
	color: #e74c3c;
	margin-bottom: 1rem;
`;

const BenefitTitle = styled.h3`
	font-size: 1.2rem;
	color: #2c3e50;
	margin-bottom: 0.75rem;
`;

const BenefitDescription = styled.p`
	color: #7f8c8d;
	font-size: 0.95rem;
	line-height: 1.5;
`;

const benefits = [
	{
		icon: <BsFillCheckCircleFill />,
		title: "Best Price Guarantee",
		description: "Book directly with us and get the best rates available. No hidden fees or charges."
	},
	{
		icon: <BsHandThumbsUpFill />,
		title: "Free Cancellation",
		description: "Flexible booking with free cancellation up to 7 days before your stay."
	},
	{
		icon: <BsFillCalendar2WeekFill />,
		title: "Secure Booking",
		description: "Your data is protected with industry-standard encryption. Book with confidence."
	},
	{
		icon: <BsCashCoin />,
		title: "Pay at Hotel",
		description: "No upfront charges. Pay for your stay when you arrive at the hotel."
	}
];

const Serviciosres = () => {
	return (
		<BenefitsSection>
			<SectionTitle>Book Direct & Save</SectionTitle>
			<BenefitsGrid>
				{benefits.map((benefit, index) => (
					<BenefitCard key={index}>
						<BenefitIcon>{benefit.icon}</BenefitIcon>
						<BenefitTitle>{benefit.title}</BenefitTitle>
						<BenefitDescription>{benefit.description}</BenefitDescription>
					</BenefitCard>
				))}
			</BenefitsGrid>
		</BenefitsSection>
	);
};

export default Serviciosres;
