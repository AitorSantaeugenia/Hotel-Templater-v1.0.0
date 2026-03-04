import React, { useState, useEffect, useRef } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../context/auth.context';
import { Link } from 'react-router-dom';
import UploadService from '../services/upload.service';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import axios from 'axios';
import { API_URL } from '../config';
import { FaUser, FaCalendarCheck, FaBed, FaCalendarAlt, FaUsers } from 'react-icons/fa';

const PageLayout = styled.div`
	display: flex;
	flex-direction: row;
	width: 100%;
	min-height: 70vh;
	margin: 0;
	background: #f8f9fa;
	overflow: hidden;

	@media (max-width: 768px) {
		flex-direction: column;
	}
`;

const Sidebar = styled.nav`
	width: 220px;
	min-width: 220px;
	background: rgba(33, 37, 41, 0.95);
	padding: 1.5rem 0;
	flex-shrink: 0;

	@media (max-width: 768px) {
		width: 100%;
		min-width: unset;
		display: flex;
		flex-direction: row;
		padding: 0;
		justify-content: stretch;
	}
`;

const MenuItem = styled.button`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.75rem;
	width: 100%;
	padding: 0.9rem 1.25rem;
	border: none;
	background: ${props => props.active ? 'rgba(231, 76, 60, 0.9)' : 'transparent'};
	color: white;
	font-size: 1rem;
	cursor: pointer;
	text-align: left;
	transition: background 0.2s ease;

	&:hover {
		background: ${props => props.active ? 'rgba(231, 76, 60, 0.95)' : 'rgba(255,255,255,0.1)'};
	}

	@media (max-width: 768px) {
		flex: 1;
		justify-content: center;
		text-align: center;
		padding: 1rem 0.75rem;
		font-size: 0.95rem;
	}
`;

const MainContent = styled.main`
	flex: 1;
	min-width: 0;
	padding: 2rem;
	overflow-y: auto;

	@media (max-width: 768px) {
		padding: 1.25rem;
	}
`;

const Container = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	max-width: 600px;
	margin: 0 auto;
`;

const Header = styled.div`
	width: 100%;
	margin-bottom: 1.5rem;
`;

const Title = styled.h1`
	color: #2c3e50;
	margin: 0;
	font-size: 1.75rem;
`;

const ProfileCard = styled.div`
	background: white;
	border-radius: 8px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
	padding: 2rem;
	width: 100%;
`;

const Form = styled.form`
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
	align-items: center;
`;

const FormGroup = styled.div`
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
	width: 100%;
	max-width: 400px;
`;

const Label = styled.label`
	font-weight: 500;
	color: #2c3e50;
`;

const Input = styled.input`
	padding: 0.8rem;
	border: 1px solid #ddd;
	border-radius: 4px;
	font-size: 1rem;
	width: 100%;

	&:focus {
		outline: none;
		border-color: #3498db;
	}
	&:disabled {
		background: #f5f5f5;
		cursor: not-allowed;
		color: #666;
	}
`;

const SubmitButton = styled.button`
	padding: 1rem 2rem;
	background: #e74c3c;
	color: white;
	border: none;
	border-radius: 4px;
	font-size: 1rem;
	cursor: pointer;
	width: 200px;
	&:hover { background: #c0392b; }
	&:disabled { opacity: 0.7; cursor: not-allowed; }
`;

const AvatarPreview = styled.div`
	width: 80px;
	height: 80px;
	border-radius: 50%;
	overflow: hidden;
	margin: 0.5rem auto;
	border: 2px solid #e74c3c;
	img { width: 100%; height: 100%; object-fit: cover; }
`;

const HeaderPreview = styled.div`
	margin-top: 0.5rem;
	font-weight: 500;
	color: #2c3e50;
`;

const BookingsList = styled.div`
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
	width: 100%;
	max-width: 900px;
`;

const BookingCard = styled(Link)`
	display: flex;
	flex-direction: row;
	background: white;
	border-radius: 12px;
	overflow: hidden;
	box-shadow: 0 4px 16px rgba(0,0,0,0.08);
	text-decoration: none;
	color: inherit;
	transition: transform 0.2s ease, box-shadow 0.2s ease;
	&:hover {
		box-shadow: 0 8px 24px rgba(0,0,0,0.12);
		transform: translateY(-2px);
	}
	@media (max-width: 640px) {
		flex-direction: column;
	}
`;

const BookingCardImage = styled.div`
	width: 220px;
	min-width: 220px;
	height: 180px;
	background: linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%);
	flex-shrink: 0;
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	@media (max-width: 640px) {
		width: 100%;
		min-width: unset;
		height: 200px;
	}
`;

const BookingCardBody = styled.div`
	flex: 1;
	padding: 1.25rem 1.5rem;
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
	min-width: 0;
`;

const BookingCardTitle = styled.h3`
	margin: 0;
	font-size: 1.25rem;
	color: #2c3e50;
	font-weight: 600;
	line-height: 1.3;
`;

const BookingCardType = styled.span`
	font-size: 0.875rem;
	color: #6c757d;
	font-weight: 500;
`;

const BookingCardDesc = styled.p`
	margin: 0;
	font-size: 0.9rem;
	color: #495057;
	line-height: 1.45;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	overflow: hidden;
`;

const AmenitiesWrap = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 0.4rem;
`;

const AmenityTag = styled.span`
	display: inline-block;
	font-size: 0.75rem;
	padding: 0.25rem 0.6rem;
	background: #f1f3f5;
	color: #495057;
	border-radius: 999px;
`;

const BookingMeta = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
	margin-top: 0.25rem;
	font-size: 0.875rem;
	color: #495057;
	span { display: flex; align-items: center; gap: 0.35rem; }
`;

const BookingFooter = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 0.75rem;
	margin-top: auto;
	padding-top: 0.75rem;
	border-top: 1px solid #eee;
`;

const BookingTotal = styled.span`
	font-size: 1.1rem;
	font-weight: 700;
	color: #2c3e50;
`;

const statusStyles = {
	confirmed: { bg: '#d4edda', color: '#155724' },
	'checked-in': { bg: '#cce5ff', color: '#004085' },
	'checked-out': { bg: '#d4edda', color: '#155724' },
	pending: { bg: '#fff3cd', color: '#856404' },
	cancelled: { bg: '#f8d7da', color: '#721c24' },
	'no-show': { bg: '#e2e3e5', color: '#383d41' }
};
const StatusBadge = styled.span`
	font-size: 0.75rem;
	font-weight: 600;
	padding: 0.35rem 0.65rem;
	border-radius: 6px;
	text-transform: capitalize;
	background: ${props => (statusStyles[props.status] || { bg: '#e2e3e5' }).bg};
	color: ${props => (statusStyles[props.status] || { color: '#383d41' }).color};
`;

const ViewDetailsLink = styled.span`
	font-size: 0.9rem;
	font-weight: 600;
	color: #e74c3c;
	&:hover { text-decoration: underline; }
`;

const EmptyBookings = styled.p`
	color: #6c757d;
	text-align: center;
	padding: 2rem;
`;

const Perfil = () => {
	const { userData, updateUser, isAdmin } = useContext(AuthContext);
	const [activeTab, setActiveTab] = useState(() =>
		typeof window !== 'undefined' && window.location.hash === '#bookings' ? 'bookings' : 'profile'
	);
	const [isLoading, setIsLoading] = useState(false);
	const [bookings, setBookings] = useState([]);
	const [bookingsLoading, setBookingsLoading] = useState(false);
	const [previewImage, setPreviewImage] = useState(null);
	const isMounted = useRef(true);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		userId: '',
		image: ''
	});

	useEffect(() => {
		return () => { isMounted.current = false; };
	}, []);

	useEffect(() => {
		if (userData && isMounted.current) {
			setFormData({
				name: userData.name || '',
				email: userData.email || '',
				userId: userData._id || '',
				image: userData.image || ''
			});
			setPreviewImage(userData.image || null);
		}
	}, [userData]);

	useEffect(() => {
		if (activeTab !== 'bookings') return;
		const token = localStorage.getItem('authToken');
		if (!token) return;
		setBookingsLoading(true);
		axios
			.get(`${API_URL}/bookings/my-bookings`, { headers: { Authorization: `Bearer ${token}` } })
			.then((res) => isMounted.current && setBookings(Array.isArray(res.data) ? res.data : []))
			.catch(() => isMounted.current && setBookings([]))
			.finally(() => isMounted.current && setBookingsLoading(false));
	}, [activeTab]);

	const handleName = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({ ...prev, [name]: value }));
	};

	const handleFileUpload = async (event) => {
		const file = event.target.files[0];
		if (!file) return;
		if (!file.type.startsWith('image/')) {
			toast.error('Please upload a valid image file');
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			toast.error('Image should not exceed 5MB');
			return;
		}
		try {
			const fd = new FormData();
			fd.append('image', file);
			const response = await UploadService.fileUpload(fd);
			const imageUrl = response.data.fileUrl;
			setPreviewImage(imageUrl);
			setFormData(prev => ({ ...prev, image: imageUrl }));
			toast.success('Image uploaded successfully');
		} catch (error) {
			toast.error('Error uploading image');
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			if (!formData.name || !formData.email || !userData) {
				toast.error('Name and email are required');
				return;
			}
			const response = await updateUser({
				name: formData.name,
				email: formData.email,
				image: formData.image,
				_id: userData._id,
				role: userData.role
			});
			if (isMounted.current && response?.user) {
				setFormData({
					name: response.user.name,
					email: response.user.email,
					userId: response.user._id,
					image: response.user.image
				});
				setPreviewImage(response.user.image);
				toast.success('Profile updated successfully');
			} else if (isMounted.current) {
				toast.error('Error updating profile');
			}
		} catch (error) {
			toast.error('Error updating profile');
		} finally {
			if (isMounted.current) setIsLoading(false);
		}
	};

	const getImageUrl = (image) => {
		if (!image) return `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}`;
		if (image.startsWith('http')) return image;
		const base = process.env.REACT_APP_API_URL || 'http://localhost:5000';
		return image.startsWith('/') ? `${base}${image}` : `${base}/uploads/${image}`;
	};

	// Server base for uploads (no /api) so /uploads/... resolves correctly
	const getRoomImageUrl = (image) => {
		if (!image) return null;
		if (image.startsWith('http')) return image;
		const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
		const base = apiUrl.replace(/\/api\/?$/, '') || 'http://localhost:5000';
		return image.startsWith('/') ? `${base}${image}` : `${base}/uploads/${image}`;
	};
	const ROOM_PLACEHOLDER_IMAGE = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=440&h=360&fit=crop';

	const formatDate = (d) => {
		if (!d) return '—';
		const date = new Date(d);
		return isNaN(date.getTime()) ? '—' : date.toLocaleDateString();
	};

	// Admin: no sidebar, single column (they use dashboard for full profile)
	if (isAdmin) {
		return (
			<Container style={{ padding: '2rem', maxWidth: 800 }}>
				<Header>
					<Title>Profile Settings</Title>
				</Header>
				<ProfileCard>
					<Form onSubmit={handleSubmit}>
						<FormGroup>
							<Label>Name</Label>
							<Input type="text" name="name" value={formData.name} onChange={handleName} placeholder="Your name" />
						</FormGroup>
						<FormGroup>
							<Label>Email</Label>
							<Input type="email" name="email" value={formData.email} onChange={handleName} disabled />
						</FormGroup>
						<FormGroup>
							<Label>Profile Picture</Label>
							<Input type="file" name="file" onChange={handleFileUpload} accept="image/*" />
							<HeaderPreview>Preview</HeaderPreview>
							<AvatarPreview>
								<img src={getImageUrl(previewImage || userData?.image)} alt="avatar" onError={(e) => { e.target.onerror = null; e.target.src = getImageUrl(null); }} />
							</AvatarPreview>
						</FormGroup>
						<SubmitButton type="submit" disabled={isLoading}>{isLoading ? 'Updating...' : 'Update'}</SubmitButton>
					</Form>
				</ProfileCard>
			</Container>
		);
	}

	// Non-admin: layout with sidebar (Profile | Bookings)
	return (
		<PageLayout>
			<Sidebar>
				<MenuItem type="button" active={activeTab === 'profile'} onClick={() => { setActiveTab('profile'); window.history.replaceState(null, '', '/profile'); }}>
					<FaUser /> Profile
				</MenuItem>
				<MenuItem type="button" active={activeTab === 'bookings'} onClick={() => { setActiveTab('bookings'); window.history.replaceState(null, '', '/profile#bookings'); }}>
					<FaCalendarCheck /> Bookings
				</MenuItem>
			</Sidebar>
			<MainContent>
				{activeTab === 'profile' && (
					<Container>
						<Header>
							<Title>Profile Settings</Title>
						</Header>
						<ProfileCard>
							<Form onSubmit={handleSubmit}>
								<FormGroup>
									<Label>Name</Label>
									<Input type="text" name="name" value={formData.name} onChange={handleName} placeholder="Your name" />
								</FormGroup>
								<FormGroup>
									<Label>Email</Label>
									<Input type="email" name="email" value={formData.email} onChange={handleName} disabled />
								</FormGroup>
								<FormGroup>
									<Label>Profile Picture</Label>
									<Input type="file" name="file" onChange={handleFileUpload} accept="image/*" />
									<HeaderPreview>Preview</HeaderPreview>
									<AvatarPreview>
										<img src={getImageUrl(previewImage || userData?.image)} alt="avatar" onError={(e) => { e.target.onerror = null; e.target.src = getImageUrl(null); }} />
									</AvatarPreview>
								</FormGroup>
								<SubmitButton type="submit" disabled={isLoading}>{isLoading ? 'Updating...' : 'Update'}</SubmitButton>
							</Form>
						</ProfileCard>
					</Container>
				)}
				{activeTab === 'bookings' && (
					<Container>
						<Header>
							<Title>My Bookings</Title>
						</Header>
						{bookingsLoading ? (
							<EmptyBookings>Loading bookings...</EmptyBookings>
						) : bookings.length === 0 ? (
							<ProfileCard>
								<EmptyBookings>You have no bookings yet.</EmptyBookings>
							</ProfileCard>
						) : (
							<BookingsList>
								{bookings.map((b) => {
									const room = b.roomTypeId || {};
									const firstImage = Array.isArray(room.images) && room.images[0] ? getRoomImageUrl(room.images[0]) : null;
									const amenities = Array.isArray(room.amenities) ? room.amenities : [];
									return (
										<BookingCard key={b._id} to={`/booking-confirmation/${b._id}`}>
											<BookingCardImage>
												<img
													src={firstImage || ROOM_PLACEHOLDER_IMAGE}
													alt={room.name || 'Room'}
													onError={(e) => { e.target.onerror = null; e.target.src = ROOM_PLACEHOLDER_IMAGE; }}
												/>
											</BookingCardImage>
											<BookingCardBody>
												<BookingCardTitle>{room.name || 'Room'}</BookingCardTitle>
												<BookingCardType>{room.type || ''} {room.size ? ` · ${room.size} m²` : ''} {room.bedType ? ` · ${room.bedType}` : ''} {room.viewType ? ` · ${room.viewType}` : ''}</BookingCardType>
												{room.description ? <BookingCardDesc>{room.description}</BookingCardDesc> : null}
												{amenities.length > 0 && (
													<AmenitiesWrap>
														{amenities.slice(0, 6).map((a, i) => (
															<AmenityTag key={i}>{a}</AmenityTag>
														))}
														{amenities.length > 6 && <AmenityTag>+{amenities.length - 6}</AmenityTag>}
													</AmenitiesWrap>
												)}
												<BookingMeta>
													<span><FaCalendarAlt /> {formatDate(b.checkIn)} – {formatDate(b.checkOut)}</span>
													<span><FaUsers /> {b.guestDetails?.numberOfGuests ?? b.numberOfRooms} {(b.guestDetails?.numberOfGuests ?? b.numberOfRooms) !== 1 ? 'guests' : 'guest'}</span>
													{b.numberOfRooms > 0 && <span><FaBed /> {b.numberOfRooms} room{b.numberOfRooms !== 1 ? 's' : ''}</span>}
												</BookingMeta>
												<BookingFooter>
													<BookingTotal>${b.totalPrice}</BookingTotal>
													<div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
														<StatusBadge status={b.status}>{b.status}</StatusBadge>
														<ViewDetailsLink>View details →</ViewDetailsLink>
													</div>
												</BookingFooter>
											</BookingCardBody>
										</BookingCard>
									);
								})}
							</BookingsList>
						)}
					</Container>
				)}
			</MainContent>
		</PageLayout>
	);
};

export default Perfil;
