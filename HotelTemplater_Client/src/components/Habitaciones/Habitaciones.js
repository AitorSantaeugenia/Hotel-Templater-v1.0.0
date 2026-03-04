import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import ReservarBuscador from '../ReservarBuscador/ReservarBuscador';
import CarouselSingle from '../CaruselSingleRoom/CarouselSingleRoom';
import './Habitaciones.css';

const API_URL = process.env.REACT_APP_API_URL;

function showValue(val) {
	if (val === undefined || val === null) return '—';
	if (typeof val === 'string' && val.trim() === '') return '—';
	return val;
}

function Habitaciones() {
	const [roomTypes, setRoomTypes] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchRoomType, setSearchRoomType] = useState(null);

	useEffect(() => {
		const fetchRoomTypes = async () => {
			try {
				const response = await axios.get(`${API_URL}/paginas/habitaciones`);
				const data = response.data;
				const list = Array.isArray(data) ? data : (data?.roomTypes || data?.data || []);
				setRoomTypes(list);
			} catch (error) {
				console.error('Error fetching room types:', error);
				toast.error('Error loading rooms');
			} finally {
				setLoading(false);
			}
		};

		fetchRoomTypes();
	}, []);

	if (loading) {
		return <div className="loading">Loading...</div>;
	}

	return (
		<div className="habitaciones-container">
			<CarouselSingle />
			<ReservarBuscador selectedRoomTypeFromCard={searchRoomType} />
			<div className="room-types-grid">
				{roomTypes.map((roomType) => {
					const type = showValue(roomType.type ?? roomType.roomType);
					const bedType = showValue(roomType.bedType);
					const maxGuests = showValue(roomType.maxGuests);
					const size = roomType.size;
					const sizeDisplay = size !== undefined && size !== null && size !== '' ? `${Number(size)} m²` : '—';
					const floor = showValue(roomType.floor);
					const viewType = showValue(roomType.viewType ?? roomType.view);
					const priceRaw = roomType.basePrice ?? roomType.price ?? roomType.basePricePerNight;
					const priceDisplay = priceRaw !== undefined && priceRaw !== null && priceRaw !== '' ? Number(priceRaw) : null;
					const imageSrc = (roomType.images && roomType.images[0]) || roomType.image || 'https://via.placeholder.com/400x300';
					return (
						<div
							key={roomType._id}
							className="room-type-card"
							role="button"
							tabIndex={0}
							onClick={() => setSearchRoomType(roomType.name || roomType.type)}
							onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSearchRoomType(roomType.name || roomType.type); } }}
						>
							<div className="room-type-image">
								<img src={imageSrc} alt={roomType.name || 'Room'} />
								<span className={`status ${(roomType.status || 'Available').toLowerCase()}`}>
									{roomType.status || 'Available'}
								</span>
							</div>
							<div className="room-type-info">
								<h2>{showValue(roomType.name)}</h2>
								<p className="description">{roomType.description || ''}</p>
								<div className="room-details">
									<p><strong>Type:</strong> {type}</p>
									<p><strong>Bed Type:</strong> {bedType}</p>
									<p><strong>Max Guests:</strong> {maxGuests}</p>
									<p><strong>Size:</strong> {sizeDisplay}</p>
									<p><strong>Floor:</strong> {floor}</p>
									<p><strong>View:</strong> {viewType}</p>
									<p><strong>Status:</strong> <span className={`status-inline ${(roomType.status || 'Available').toLowerCase()}`}>{roomType.status || 'Available'}</span> <span className="status-hint">(used for availability calendar)</span></p>
								</div>
								<div className="amenities">
									<h3>Amenities</h3>
									<ul>
										{(roomType.amenities || []).map((amenity, index) => (
											<li key={index}>{amenity}</li>
										))}
									</ul>
								</div>
								<div className="price">
									<p>Starting from <strong>${priceDisplay != null ? priceDisplay : '—'}</strong> per night</p>
								</div>
								<button className="book-button">Book Now</button>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default Habitaciones;
