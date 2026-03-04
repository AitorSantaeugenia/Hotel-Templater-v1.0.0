import React, { useState, useEffect } from 'react';
import { Switch, Route, Link, useHistory, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaHome, FaBed, FaCalendarAlt, FaUser, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/auth.context';
import RoomsDashboard from './Rooms/RoomsDashboard';
import Bookings from './Bookings/Bookings';
import Perfil from './Perfil';
import DashboardHome from './DashboardHome';

const BREAKPOINT = '768px';

const DashboardContainer = styled.div`
	display: flex;
	min-height: 100vh;
	position: relative;
`;

const Sidebar = styled.div`
	width: 250px;
	min-width: 250px;
	background: #2c3e50;
	color: white;
	padding: 20px 0;
	transition: transform 0.25s ease, box-shadow 0.25s ease;

	@media (max-width: ${BREAKPOINT}) {
		position: fixed;
		top: 0;
		left: 0;
		bottom: 0;
		z-index: 1000;
		transform: translateX(${p => p.$open ? '0' : '-100%'});
		box-shadow: ${p => p.$open ? '4px 0 20px rgba(0,0,0,0.2)' : 'none'};
	}
`;

const MainContent = styled.div`
	flex: 1;
	min-width: 0;
	padding: 20px;
	background: #f5f6fa;

	@media (max-width: ${BREAKPOINT}) {
		padding: 16px;
		padding-top: 56px;
	}
`;

const MenuToggle = styled.button`
	display: none;
	position: fixed;
	top: 12px;
	left: 12px;
	z-index: 1001;
	width: 44px;
	height: 44px;
	border: none;
	border-radius: 8px;
	background: #2c3e50;
	color: white;
	cursor: pointer;
	align-items: center;
	justify-content: center;
	box-shadow: 0 2px 8px rgba(0,0,0,0.15);

	@media (max-width: ${BREAKPOINT}) {
		display: flex;
	}
`;

const Overlay = styled.div`
	display: none;
	@media (max-width: ${BREAKPOINT}) {
		display: ${p => p.$open ? 'block' : 'none'};
		position: fixed;
		inset: 0;
		background: rgba(0,0,0,0.4);
		z-index: 999;
	}
`;

const Logo = styled.div`
	margin-bottom: 30px;
	font-size: 24px;
	font-weight: bold;
	padding: 0 20px;

	@media (max-width: ${BREAKPOINT}) {
		font-size: 20px;
		margin-bottom: 20px;
	}
`;

const MenuItem = styled(Link)`
	display: flex;
	align-items: center;
	padding: 15px 20px;
	color: white;
	text-decoration: none;
	transition: background 0.3s ease;
	gap: 10px;

	&:hover {
		background: #34495e;
	}

	&.active {
		background: #3498db;
	}
`;

const LogoutButton = styled.button`
	display: flex;
	align-items: center;
	padding: 15px 20px;
	color: #e74c3c;
	background: none;
	border: none;
	cursor: pointer;
	transition: background 0.3s ease;
	gap: 10px;
	width: 100%;
	text-align: left;

	&:hover {
		background: #34495e;
		color: rgb(187, 62, 48);
	}
`;

const Dashboard = () => {
	const { logOutUser } = useAuth();
	const history = useHistory();
	const location = useLocation();
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		setMenuOpen(false);
	}, [location.pathname]);

	const handleLogout = () => {
		logOutUser();
		history.push('/');
	};

	return (
		<DashboardContainer>
			<Overlay $open={menuOpen} onClick={() => setMenuOpen(false)} aria-hidden="true" />
			<MenuToggle onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
				{menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
			</MenuToggle>
			<Sidebar $open={menuOpen}>
				<Logo>Hotel Admin</Logo>
				<MenuItem to="/dashboard" onClick={() => setMenuOpen(false)}>
					<FaHome /> Dashboard
				</MenuItem>
				<MenuItem to="/dashboard/rooms" onClick={() => setMenuOpen(false)}>
					<FaBed /> Rooms
				</MenuItem>
				<MenuItem to="/dashboard/bookings" onClick={() => setMenuOpen(false)}>
					<FaCalendarAlt /> Bookings
				</MenuItem>
				<MenuItem to="/dashboard/perfil" onClick={() => setMenuOpen(false)}>
					<FaUser /> Profile
				</MenuItem>
				<LogoutButton onClick={handleLogout}>
					<FaSignOutAlt /> Logout
				</LogoutButton>
			</Sidebar>
			<MainContent>
				<Switch>
					<Route exact path="/dashboard" component={DashboardHome} />
					<Route path="/dashboard/rooms" component={RoomsDashboard} />
					<Route path="/dashboard/bookings" component={Bookings} />
					<Route path="/dashboard/perfil" component={Perfil} />
				</Switch>
			</MainContent>
		</DashboardContainer>
	);
};

export default Dashboard;
