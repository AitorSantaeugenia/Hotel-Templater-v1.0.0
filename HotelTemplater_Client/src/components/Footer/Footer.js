import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useHistory } from 'react-router-dom';
import styled from 'styled-components';
import { FaHome, FaBed, FaUtensils, FaShoppingBag, FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowUp } from 'react-icons/fa';
import { APP_NAME, APP_VERSION } from '../../config';

const FooterContainer = styled.footer`
	background: rgba(33, 37, 41, 0.95);
	backdrop-filter: blur(10px);
	color: white;
	padding: 4rem 0 2rem;
	position: relative;
`;

const FooterContent = styled.div`
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 2rem;
`;

const FooterGrid = styled.div`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
	gap: 2rem;
	margin-bottom: 3rem;
`;

const FooterSection = styled.div`
	h3 {
		color: #e74c3c;
		font-size: 1.2rem;
		margin-bottom: 1.5rem;
		text-transform: uppercase;
		letter-spacing: 1px;
	}
`;

const ContactInfo = styled.div`
	p {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1rem;
		color: #ccc;
		transition: color 0.3s ease;

		&:hover {
			color: #e74c3c;
		}
	}
`;

const LogoContainer = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;

	img {
		max-width: 200px;
		height: auto;
		transition: transform 0.3s ease;

		&:hover {
			transform: scale(1.05);
		}
	}
`;

const FooterLinks = styled.ul`
	list-style: none;
	padding: 0;
	margin: 0;

	li {
		margin-bottom: 1rem;

		a {
			color: #ccc;
			text-decoration: none;
			display: flex;
			align-items: center;
			gap: 0.5rem;
			transition: all 0.3s ease;
			cursor: pointer;

			&:hover {
				color: #e74c3c;
				transform: translateX(5px);
			}
		}
	}
`;

const Copyright = styled.div`
	text-align: center;
	padding-top: 2rem;
	border-top: 1px solid rgba(255, 255, 255, 0.1);
	color: #ccc;
	font-size: 0.9rem;

	a {
		color: #e74c3c;
		text-decoration: none;
		transition: color 0.3s ease;

		&:hover {
			color: white;
		}
	}
`;

const ScrollToTop = styled.button`
	position: fixed;
	bottom: 2rem;
	right: 2rem;
	width: 48px;
	height: 48px;
	background: #e74c3c;
	color: white;
	border: none;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	cursor: ${props => props.show ? 'pointer' : 'default'};
	pointer-events: ${props => props.show ? 'auto' : 'none'};
	transition: opacity 0.25s ease, visibility 0.25s ease, transform 0.2s ease, box-shadow 0.2s ease;
	opacity: ${props => props.show ? 1 : 0};
	visibility: ${props => props.show ? 'visible' : 'hidden'};
	box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
	z-index: 9999;

	&:hover {
		background: #c0392b;
		transform: translateY(-3px);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
	}
`;

const FooterMenu = () => {
	const [showButton, setShowButton] = useState(false);
	const history = useHistory();

	const navigate = (path) => {
		history.push(path);
	};

	useEffect(() => {
		const getScrollTop = () =>
			window.pageYOffset ?? document.documentElement.scrollTop ?? document.body.scrollTop ?? 0;

		const handleScroll = () => {
			setShowButton(getScrollTop() > 80);
		};
		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });
		document.addEventListener('scroll', handleScroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', handleScroll);
			document.removeEventListener('scroll', handleScroll);
		};
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const scrollToTopButton = (
		<ScrollToTop show={showButton} onClick={scrollToTop} type="button" aria-label="Scroll to top">
			<FaArrowUp />
		</ScrollToTop>
	);

	return (
		<FooterContainer>
			<FooterContent>
				<FooterGrid>
					<FooterSection>
						<h3>Contacto</h3>
						<ContactInfo>
							<p><FaMapMarkerAlt /> C/ Falsa 123, 9209</p>
							<p><FaPhone /> 669596326</p>
							<p><FaEnvelope /> hotelcatalunya@gmail.com</p>
						</ContactInfo>
					</FooterSection>

					<FooterSection>
						<LogoContainer>
							<img
								src="https://res.cloudinary.com/NOTANYMORE_CHANGE_THIS/.png"
								alt="Hotel Catalunya"
							/>
						</LogoContainer>
					</FooterSection>

					<FooterSection>
						<h3>Enlaces Rápidos</h3>
						<FooterLinks>
							<li>
								<a onClick={() => navigate('/')}>
									<FaHome /> Home
								</a>
							</li>
							<li>
								<a onClick={() => navigate('/rooms')}>
									<FaBed /> Rooms
								</a>
							</li>
							{/* <li>
								<a onClick={() => navigate('/restaurante')}>
									<FaUtensils /> Restaurante
								</a>
							</li>
							<li>
								<a onClick={() => navigate('/tienda')}>
									<FaShoppingBag /> Tienda
								</a>
							</li> */}
							<li>
								<a onClick={() => navigate('/contact')}>
									<FaEnvelope /> Contact
								</a>
							</li>
						</FooterLinks>
					</FooterSection>
				</FooterGrid>

				<Copyright>
					&copy; {new Date().getFullYear()} {APP_NAME} v{APP_VERSION}. All rights reserved.
				</Copyright>
			</FooterContent>

			{typeof document !== 'undefined' && document.body && ReactDOM.createPortal(scrollToTopButton, document.body)}
		</FooterContainer>
	);
};

export default FooterMenu;
