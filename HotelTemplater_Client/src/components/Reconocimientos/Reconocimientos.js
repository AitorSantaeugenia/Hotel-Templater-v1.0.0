import React from 'react';
import styled from 'styled-components';
import { FaAward, FaCertificate, FaMedal } from 'react-icons/fa';
import './Reconocimientos.css';

const AwardsSection = styled.section`
	padding: 60px 20px;
	background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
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

const AwardsGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
	gap: 2rem;
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 20px;
`;

const AwardCard = styled.div`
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

const AwardIcon = styled.div`
	font-size: 2.5rem;
	color: #e74c3c;
	margin-bottom: 1rem;
`;

const AwardTitle = styled.h3`
	font-size: 1.2rem;
	color: #2c3e50;
	margin-bottom: 0.5rem;
`;

const AwardDescription = styled.p`
	color: #7f8c8d;
	font-size: 0.9rem;
	line-height: 1.5;
`;

const awards = [
	{
		icon: <FaAward />,
		title: "Best Luxury Hotel 2023",
		description: "Awarded by International Hotel Association"
	},
	{
		icon: <FaCertificate />,
		title: "5-Star Excellence",
		description: "Certified by Global Hospitality Standards"
	},
	{
		icon: <FaMedal />,
		title: "Customer Satisfaction",
		description: "Top rated by guest reviews"
	}
];

const Reconocimientos = () => {
	return (
		<AwardsSection>
			<SectionTitle>Awards & Recognition</SectionTitle>
			<AwardsGrid>
				{awards.map((award, index) => (
					<AwardCard key={index}>
						<AwardIcon>{award.icon}</AwardIcon>
						<AwardTitle>{award.title}</AwardTitle>
						<AwardDescription>{award.description}</AwardDescription>
					</AwardCard>
				))}
			</AwardsGrid>
		</AwardsSection>
	);
};

export default Reconocimientos;
