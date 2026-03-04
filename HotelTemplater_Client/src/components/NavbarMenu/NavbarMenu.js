import { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../../context/auth.context';
import styled from 'styled-components';
import { useHistory } from 'react-router-dom';
import { FaUserCircle, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const NavbarContainer = styled.nav`
	background: rgba(33, 37, 41, 0.95);
	backdrop-filter: blur(10px);
	padding: 0.5rem 0;

	width: 100%;
	top: 0;
	z-index: 1000;
	transition: all 0.3s ease;
	box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

	&:hover {
		background: rgba(33, 37, 41, 1);
	}
`;

const NavContent = styled.div`
	max-width: 1200px;
	margin: 0 auto;
	padding: 0 1rem;
	display: flex;
	justify-content: space-between;
	align-items: center;
`;

const Logo = styled.div`
	font-size: 1.5rem;
	font-weight: 700;
	color: white;
	cursor: pointer;
	transition: color 0.3s ease;

	&:hover {
		color: #e74c3c;
	}
`;

const NavLinks = styled.div`
	display: flex;
	align-items: center;
	gap: 1.5rem;

	@media (max-width: 768px) {
		display: none;
	}
`;

const NavLink = styled.a`
	color: white;
	text-decoration: none;
	font-size: 0.95rem;
	display: flex;
	align-items: center;
	gap: 0.5rem;
	padding: 0.5rem 1rem;
	border-radius: 5px;
	transition: all 0.3s ease;
	cursor: pointer;

	&:hover {
		background: rgba(255, 255, 255, 0.1);
		color: #e74c3c;
	}
`;

const UserSection = styled.div`
	display: flex;
	align-items: center;
	gap: 1rem;
`;

const UserAvatar = styled.img`
	width: 35px;
	height: 35px;
	border-radius: 50%;
	cursor: pointer;
	border: 2px solid #e74c3c;
	transition: all 0.3s ease;

	&:hover {
		transform: scale(1.1);
		border-color: white;
	}
`;

const AuthButton = styled.button`
	background: transparent;
	border: 2px solid #e74c3c;
	color: #e74c3c;
	padding: 0.5rem 1rem;
	border-radius: 5px;
	cursor: pointer;
	font-size: 0.9rem;
	transition: all 0.3s ease;
	display: flex;
	align-items: center;
	gap: 0.5rem;

	&:hover {
		background: #e74c3c;
		color: white;
	}
`;

const MobileMenuButton = styled.button`
	display: none;
	background: none;
	border: none;
	color: white;
	font-size: 1.5rem;
	cursor: pointer;

	@media (max-width: 768px) {
		display: block;
	}
`;

const MobileMenu = styled.div`
	display: none;
	position: absolute;
	top: 100%;
	left: 0;
	right: 0;
	background: rgba(33, 37, 41, 0.95);
	padding: 1rem;
	z-index: 1000;

	@media (max-width: 768px) {
		display: ${props => props.isOpen ? 'block' : 'none'};
	}
`;

const MobileNavLink = styled.a`
	display: block;
	color: white;
	text-decoration: none;
	padding: 0.75rem 1rem;
	border-radius: 5px;
	transition: all 0.3s ease;

	&:hover {
		background: rgba(255, 255, 255, 0.1);
		color: #e74c3c;
	}
`;

function NavbarMenu() {
	const { isLoggedIn, user, userData, logOutUser, isAdmin } = useContext(AuthContext);
	const history = useHistory();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

	const navigate = (path) => {
		history.push(path);
		setIsMobileMenuOpen(false);
	};

	const getImageUrl = (image) => {
		if (!image) return `https://ui-avatars.com/api/?name=${encodeURIComponent(userData?.name || 'User')}`;
		if (image.startsWith('http')) return image;
		if (image.startsWith('/uploads')) return `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${image}`;
		return `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/uploads/${image}`;
	};

	return (
		<NavbarContainer>
			<NavContent>
				<Logo onClick={() => navigate('/')}>Hotel Catalunya</Logo>
				
				<NavLinks>
					<NavLink onClick={() => navigate('/')}>
						Home
					</NavLink>
					<NavLink onClick={() => navigate('/rooms')}>
						Rooms
					</NavLink>
					<NavLink onClick={() => navigate('/contact')}>
						Contact
					</NavLink>
				</NavLinks>

				<UserSection>
					{isLoggedIn ? (
						<>
							{isAdmin && (
								<NavLink onClick={() => navigate('/dashboard')}>
									Dashboard
								</NavLink>
							)}
							{userData?.image ? (
								<UserAvatar 
									src={getImageUrl(userData.image)} 
									alt="avatar" 
									onClick={() => navigate(isAdmin ? '/dashboard/perfil' : '/profile')}
									onError={(e) => {
										e.target.onerror = null;
										e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(userData?.name || 'User')}`;
									}}
								/>
							) : (
								<FaUserCircle 
									size={35} 
									color="#e74c3c" 
									onClick={() => navigate(isAdmin ? '/dashboard/perfil' : '/profile')}
									style={{ cursor: 'pointer' }}
								/>
							)}
							<AuthButton onClick={logOutUser}>
								<FaSignOutAlt /> Logout
							</AuthButton>
						</>
					) : (
						<>
							<AuthButton onClick={() => navigate('/signup')}>
								Sign Up
							</AuthButton>
							<AuthButton onClick={() => navigate('/login')}>
								Login
							</AuthButton>
						</>
					)}
				</UserSection>

				<MobileMenuButton onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
					<FaBars />
				</MobileMenuButton>
			</NavContent>

			<MobileMenu isOpen={isMobileMenuOpen}>
				<MobileNavLink onClick={() => navigate('/')}>
					Home
				</MobileNavLink>
				<MobileNavLink onClick={() => navigate('/rooms')}>
					Rooms
				</MobileNavLink>
				<MobileNavLink onClick={() => navigate('/contact')}>
					Contact
				</MobileNavLink>
				{isLoggedIn && isAdmin && (
					<MobileNavLink onClick={() => navigate('/dashboard')}>
						Dashboard
					</MobileNavLink>
				)}
				{isLoggedIn ? (
					<>
						<MobileNavLink onClick={() => navigate(isAdmin ? '/dashboard/perfil' : '/profile')}>
							<FaUserCircle /> Profile
						</MobileNavLink>
						<MobileNavLink onClick={logOutUser}>
							<FaSignOutAlt /> Logout
						</MobileNavLink>
					</>
				) : (
					<>
						<MobileNavLink onClick={() => navigate('/signup')}>
							Sign Up
						</MobileNavLink>
						<MobileNavLink onClick={() => navigate('/login')}>
							Login
						</MobileNavLink>
					</>
				)}
			</MobileMenu>
		</NavbarContainer>
	);
}

export default NavbarMenu;
