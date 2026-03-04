import React, { useState, useEffect, useRef } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../../context/auth.context';
import { useHistory, Link } from 'react-router-dom';
import UploadService from '../../services/upload.service';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { FaHome, FaBed, FaCalendarAlt, FaUser, FaSignOutAlt } from 'react-icons/fa';
import AuthService from '../../services/auth.service';

const DashboardContainer = styled.div`
	display: flex;
	min-height: 100vh;
`;

const Sidebar = styled.div`
	width: 250px;
	background: #2c3e50;
	color: white;
	padding: 20px 0;
	@media (max-width: 768px) {
		display: none;
	}
`;

const MainContent = styled.div`
	flex: 1;
	min-width: 0;
	padding: 2rem;
	background-color: #f5f6fa;
	@media (max-width: 768px) {
		padding: 1rem;
	}
`;

const Logo = styled.div`
	font-size: 1.5rem;
	font-weight: 700;
	margin-bottom: 30px;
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
		color:rgb(187, 62, 48);
	}
`;

const Container = styled.div`
	padding: 2rem;
	max-width: 800px;
	margin: 0 auto;
	display: flex;
	flex-direction: column;
	align-items: center;
	@media (max-width: 768px) {
		padding: 1rem;
	}
`;

const Header = styled.div`
	display: flex;
	justify-content: center;
	align-items: center;
	margin-bottom: 2rem;
	width: 100%;
	@media (max-width: 768px) { margin-bottom: 1.25rem; }
`;

const Title = styled.h1`
	color: #2c3e50;
	margin: 0;
	font-size: 2rem;
	text-align: left;
	@media (max-width: 768px) { font-size: 1.4rem; }
`;

const ProfileCard = styled.div`
	background: white;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	padding: 2rem;
	margin-bottom: 2rem;
	width: 100%;
	max-width: 600px;
`;

const AvatarSection = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	margin-bottom: 2rem;
`;

const Avatar = styled.img`
	width: 150px;
	height: 150px;
	border-radius: 50%;
	object-fit: cover;
	margin-bottom: 1rem;
	border: 4px solid #3498db;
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
	text-align: left;
`;

const Input = styled.input`
	padding: 0.8rem;
	border: 1px solid #ddd;
	border-radius: 4px;
	font-size: 1rem;
	width: 100%;
	text-align: left;

	&:focus {
		outline: none;
		border-color: #3498db;
	}

	&:disabled {
		background-color: #f5f5f5;
		cursor: not-allowed;
		border-color: #ddd;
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
	transition: background 0.3s ease;
	width: 200px;
	text-align: center;

	&:hover {
		background: #c0392b;
	}
`;

const AvatarPreview = styled.div`
	width: 80px;
	height: 80px;
	border-radius: 50%;
	overflow: hidden;
	margin: 1rem auto;
	border: 2px solid #e74c3c;
	
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
`;

const HeaderPreview = styled.div`{
	margin-top: 1rem;
	font-weight: 500;
    color: #2c3e50;
    text-align: left;
}`

const Perfil = () => {
	const { isLoggedIn, user, userData, logOutUser, updateUser } = useContext(AuthContext);
	const history = useHistory();
	const [isLoading, setIsLoading] = useState(false);
	const [previewImage, setPreviewImage] = useState(null);
	const isMounted = useRef(true);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		userId: '',
		image: ''
	});

	const handleLogout = () => {
		logOutUser();
		history.push('/login');
	};

	// Cleanup function
	useEffect(() => {
		return () => {
			isMounted.current = false;
		};
	}, []);

	// Actualizar los datos cuando userData cambie
	useEffect(() => {
		if (userData && isMounted.current) {
			console.log('UserData:', userData);
			setFormData({
				name: userData.name || '',
				email: userData.email || '',
				userId: userData._id || '',
				image: userData.image || ''
			});
			setPreviewImage(userData.image || null);
		}
	}, [userData]);

	const handleName = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value
		}));
	};

	const handleFileUpload = async (event) => {
		const file = event.target.files[0];
		if (!file) return;

		// Validar tipo de archivo
		if (!file.type.startsWith('image/')) {
			toast.error('Please upload a valid image file');
			return;
		}

		// Validar tamaño del archivo (5MB máximo)
		if (file.size > 5 * 1024 * 1024) {
			toast.error('Image should not exceed 5MB');
			return;
		}

		try {
			const formData = new FormData();
			formData.append('image', file);

			const response = await UploadService.fileUpload(formData);
			const imageUrl = response.data.fileUrl;

			// Actualizar la vista previa
			setPreviewImage(imageUrl);

			// Actualizar el formulario
			setFormData(prev => ({
				...prev,
				image: imageUrl
			}));

			toast.success('Image uploaded successfully');
		} catch (error) {
			console.error('Error uploading image:', error);
			toast.error('Error uploading image');
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);

		try {
			if (!formData.name || !formData.email) {
				toast.error('Name and email are required');
				return;
			}

			if (!userData) {
				toast.error('User data not available');
				return;
			}

			const updatedUser = {
				name: formData.name,
				email: formData.email,
				image: formData.image,
				_id: userData._id,
				role: userData.role
			};
			
			const response = await updateUser(updatedUser);
			console.log('Update response:', response);

			if (isMounted.current) {
				if (response.user) {
					setFormData({
						name: response.user.name,
						email: response.user.email,
						userId: response.user._id,
						image: response.user.image
					});
					setPreviewImage(response.user.image);
					toast.success('Profile updated successfully');
				} else {
					toast.error('Error updating profile');
				}
			}
		} catch (error) {
			console.error('Error updating profile:', error);
			toast.error('Error updating profile');
		} finally {
			if (isMounted.current) {
				setIsLoading(false);
			}
		}
	};

	const getImageUrl = (image) => {
		if (!image) return `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}`;
		if (image.startsWith('http')) return image;
		if (image.startsWith('/uploads')) return `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${image}`;
		return `${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/uploads/${image}`;
	};

	return (
		<DashboardContainer>
		<Sidebar>
				<Logo>Hotel Admin</Logo>
				<MenuItem to="/dashboard">
					<FaHome /> Dashboard
				</MenuItem>
				<MenuItem to="/dashboard/rooms">
					<FaBed /> Rooms
				</MenuItem>
				<MenuItem to="/dashboard/bookings">
					<FaCalendarAlt /> Bookings
				</MenuItem>
				<MenuItem to="/dashboard/perfil">
					<FaUser /> Profile
				</MenuItem>
				<LogoutButton onClick={handleLogout}>
					<FaSignOutAlt /> Logout
				</LogoutButton>
			</Sidebar>
			<MainContent>
				<Container>
					<Header>
						<Title>Profile Settings</Title>
					</Header>

					<ProfileCard>
						<AvatarSection>
							<Avatar 
								src={getImageUrl(previewImage || userData?.image)} 
								alt="Profile"
								onError={(e) => {
									e.target.onerror = null;
									e.target.src = getImageUrl(null);
								}}
							/>
						</AvatarSection>

						<Form onSubmit={handleSubmit}>
							<FormGroup>
								<Label>Name</Label>
								<Input
									type="text"
									name="name"
									value={formData.name}
									onChange={handleName}
									placeholder="Your name"
								/>
							</FormGroup>

							<FormGroup>
								<Label>Email</Label>
								<Input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleName}
									placeholder="Your email"
									disabled
								/>
							</FormGroup>

							<FormGroup>
								<Label>Profile Picture:</Label>
								<Input 
									type="file" 
									name="file" 
									onChange={handleFileUpload}
									accept="image/*"
								/>
								<HeaderPreview>Preview:</HeaderPreview>
								<AvatarPreview>
									<img 
										src={getImageUrl(previewImage || userData?.image)} 
										alt="avatar" 
										onError={(e) => {
											e.target.onerror = null;
											e.target.src = getImageUrl(null);
										}}
									/>
								</AvatarPreview>
							</FormGroup>

							<SubmitButton type="submit" disabled={isLoading}>
								{isLoading ? 'Updating...' : 'Update Profile'}
							</SubmitButton>
						</Form>
					</ProfileCard>
				</Container>
			</MainContent>
		</DashboardContainer>
	);
};

export default Perfil;
