import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { FaPlus, FaEdit, FaTrash, FaUsers, FaEuroSign, FaBed, FaBath, FaCheck, FaBuilding } from 'react-icons/fa';
import { roomsAPI } from '../../../services/api';
import RoomForm from './RoomForm';
import { useAuth } from '../../../context/auth.context';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';

const DashboardContainer = styled.div`
  padding: 20px;
  @media (max-width: 768px) { padding: 12px; }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  flex-wrap: wrap;
  gap: 12px;
  @media (max-width: 768px) { margin-bottom: 20px; }
`;

const Title = styled.h1`
  color: #2c3e50;
  margin: 0;
  font-size: 2rem;
  @media (max-width: 768px) { font-size: 1.4rem; }
`;

const AddButton = styled.button`
  background: #2ecc71;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  transition: background 0.3s ease;

  &:hover {
    background: #27ae60;
  }
`;

const RoomsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const RoomStatus = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: bold;
  background: ${props => {
    switch (props.status) {
      case 'Available': return '#2ecc71';
      case 'Not Available': return '#e74c3c';
      case 'Occupied': return '#f1c40f';
      case 'Maintenance': return '#e74c3c';
      case 'Cleaning': return '#3498db';
      case 'Reserved': return '#9b59b6';
      default: return '#95a5a6';
    }
  }};
  color: white;
`;

const RoomCard = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
  }
`;

const RoomImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const RoomInfo = styled.div`
  padding: 20px;
  @media (max-width: 768px) { padding: 14px; }
`;

const RoomName = styled.h3`
  margin: 0 0 10px 0;
  color: #2c3e50;
`;

const RoomType = styled.p`
  color: #7f8c8d;
  margin: 0 0 10px 0;
`;

const RoomDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 10px;
  color: #34495e;
`;

const DetailItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
`;

const RoomSpecs = styled.div`
  margin: 15px 0;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 4px;
`;

const SpecItem = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  color: #34495e;
  font-size: 14px;

  &:last-child {
    margin-bottom: 0;
  }
`;

const SpecLabel = styled.span`
  color: #7f8c8d;
  font-weight: 500;
`;

const SpecValue = styled.span`
  color: #2c3e50;
`;

const RoomDescription = styled.p`
  color: #7f8c8d;
  margin: 0 0 15px 0;
  line-height: 1.5;
`;

const AmenitiesList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 10px 0;
`;

const AmenityTag = styled.span`
  background: #f0f0f0;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #2c3e50;
`;

const HouseRulesList = styled.div`
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #eee;
`;

const HouseRuleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  color: #7f8c8d;
  margin-bottom: 5px;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background 0.3s ease;

  &.edit {
    color: #3498db;

    &:hover {
      background: rgba(52, 152, 219, 0.1);
    }
  }

  &.delete {
    color: #e74c3c;

    &:hover {
      background: rgba(231, 76, 60, 0.1);
    }
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #7f8c8d;
`;

const ErrorMessage = styled.div`
  text-align: center;
  padding: 40px;
  color: #e74c3c;
`;

const RoomsDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const { isLoggedIn } = useAuth();
  const history = useHistory();
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      history.push('/login');
      return;
    }
    fetchRooms();
  }, [isLoggedIn, history]);

  const fetchRooms = async () => {
    try {
      setLoading(true);
      console.log('Starting to fetch rooms...');
      const response = await roomsAPI.getAll();
      console.log('Received rooms response:', response);
      if (response && response.data && isMounted.current) {
        setRooms(response.data);
        setError(null);
      } else {
        throw new Error('Invalid response format');
      }
    } catch (err) {
      console.error('Error fetching rooms:', err);
      if (err.message === 'No authentication token found') {
        history.push('/login');
      } else if (isMounted.current) {
        setError(err.response?.data?.message || 'Failed to fetch rooms. Please try again later.');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
      }
    }
  };

  // Función para verificar si un número de habitación ya existe
  const checkRoomNumberExists = async (roomNumber) => {
    try {
      // Primero verificar en el estado local
      const existingRoom = rooms.find(room => room.roomNumber === roomNumber);
      if (existingRoom) {
        return true;
      }
      
      // Si no existe en el estado local, verificar en la base de datos
      // Podríamos implementar una API específica para esto, pero por ahora
      // simplemente intentaremos crear la habitación y manejaremos el error
      return false;
    } catch (err) {
      console.error('Error checking room number:', err);
      return false;
    }
  };

  const handleAddRoom = async (roomData) => {
    try {
      // Check if room number already exists in local state
      const existingRoom = rooms.find(room => room.roomNumber === roomData.roomNumber);
      if (existingRoom) {
        toast.error('Room number already exists. Please choose another number.');
        return;
      }
      
      // Check if room number exists in database
      try {
        const checkResponse = await roomsAPI.checkRoomNumber(roomData.roomNumber);
        if (checkResponse.data.exists) {
          toast.error('Room number already exists in the database. Please choose another number.');
          return;
        }
      } catch (checkErr) {
        // If there's an error checking, we continue with creation
        // as the server will also check uniqueness
      }
      
      // Try to create the room
      const response = await roomsAPI.create(roomData);
      
      if (response && response.data && isMounted.current) {
        // Update state with new room
        setRooms(prevRooms => [...prevRooms, response.data]);
        
        // Close form and show success message
        setShowForm(false);
        toast.success('Room created successfully');
      }
    } catch (err) {
      // If error is that room number already exists, show specific message
      if (err.response?.data?.message?.includes('Room number already exists')) {
        toast.error('Room number already exists. Please choose another number.');
      } else if (err.response?.status === 500) {
        toast.error('Server error while creating room. Please try again.');
      } else {
        toast.error(err.response?.data?.message || 'Error creating room');
      }
    }
  };

  const handleEditRoom = async (roomData) => {
    try {
      const response = await roomsAPI.update(editingRoom._id, roomData);
      
      if (isMounted.current) {
        // Update rooms list with edited room
        setRooms(prevRooms => {
          const updatedRooms = prevRooms.map(room => 
            room._id === editingRoom._id ? response.data : room
          );
          return updatedRooms;
        });
        
        setShowForm(false);
        setEditingRoom(null);
        toast.success('Room updated successfully');
      }
    } catch (err) {
      // Check if the error is due to duplicate room number
      if (err.response?.data?.message?.includes('Room number already exists')) {
        toast.error('Room number already exists. Please choose another number.');
      } else if (err.response?.status === 500) {
        toast.error('Room number already exists. Please choose another number.');
      } else {
        toast.error(err.response?.data?.message || 'Error updating room');
      }
    }
  };

  const handleDeleteRoom = async (roomId) => {
    const roomToDelete = rooms.find(room => room._id === roomId);
    if (!roomToDelete) return;

    const toastId = toast(
      <div>
        <div style={{ marginBottom: '10px' }}>
          Are you sure you want to delete room {roomToDelete.name} ({roomToDelete.roomNumber})?
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            onClick={() => {
              toast.dismiss(toastId);
              toast.success('Deletion cancelled');
            }}
            style={{
              padding: '5px 10px',
              background: '#f8f9fa',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              try {
                await roomsAPI.delete(roomId);
                fetchRooms();
                toast.dismiss(toastId);
                toast.error('Room deleted successfully', {
                  style: {
                    background: '#e74c3c',
                    color: 'white'
                  }
                });
              } catch (err) {
                toast.dismiss(toastId);
                setError(err.response?.data?.message || 'Failed to delete room. Please try again.');
              }
            }}
            style={{
              padding: '5px 10px',
              background: '#e74c3c',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Delete
          </button>
        </div>
      </div>,
      {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: {
          background: '#fff',
          color: '#2c3e50',
          padding: '15px',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }
      }
    );
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingRoom) {
        await handleEditRoom(formData);
      } else {
        await handleAddRoom(formData);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving room');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingRoom(null);
  };

  if (loading) {
    return <LoadingMessage>Loading rooms...</LoadingMessage>;
  }

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  return (
    <DashboardContainer>
      <Header>
        <Title>Rooms Management</Title>
        <AddButton onClick={() => setShowForm(true)}>
          <FaPlus /> Add Room
        </AddButton>
      </Header>

      <RoomsGrid>
        {rooms.map((room) => (
          <RoomCard key={room._id}>
            <RoomStatus status={room.isActive ? 'Available' : 'Not Available'}>
              {room.isActive ? 'Available' : 'Not Available'}
            </RoomStatus>
            <RoomImage 
              src={
                room.images && room.images.length > 0
                  ? room.images[0]
                  : '/images/plahceHolderRoom.png'
              }
              alt={room.name || 'Room image'}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/plahceHolderRoom.png';
              }}
            />
            <RoomInfo>
              <RoomName>{room.name || 'Unnamed Room'}</RoomName>
              <RoomType>Room {room.roomNumber || 'N/A'}</RoomType>
              
              <RoomDetails>
                <DetailItem key={`${room._id}-guests`}>
                  <FaUsers /> {room.maxGuests || 0} guests
                </DetailItem>
                <DetailItem key={`${room._id}-price`}>
                  <FaEuroSign /> {room.basePrice || 0}€/night
                </DetailItem>
                <DetailItem key={`${room._id}-floor`}>
                  <FaBed /> Floor {room.floor || 0}
                </DetailItem>
                <DetailItem key={`${room._id}-size`}>
                  <FaBuilding /> {room.size || 0}m²
                </DetailItem>
              </RoomDetails>

              <RoomSpecs>
                <SpecItem key={`${room._id}-type`}>
                  <SpecLabel>Type:</SpecLabel>
                  <SpecValue>{room.type || 'Standard'}</SpecValue>
                </SpecItem>
                <SpecItem key={`${room._id}-bed`}>
                  <SpecLabel>Bed:</SpecLabel>
                  <SpecValue>{room.bedType || 'Double'}</SpecValue>
                </SpecItem>
                <SpecItem key={`${room._id}-view`}>
                  <SpecLabel>View:</SpecLabel>
                  <SpecValue>{room.viewType || 'City View'}</SpecValue>
                </SpecItem>
              </RoomSpecs>

              <RoomDescription>{room.description || 'No description available'}</RoomDescription>
              
              {room.amenities && room.amenities.length > 0 && (
                <AmenitiesList>
                  {room.amenities.map((amenity, index) => (
                    <AmenityTag key={`${room._id}-amenity-${index}-${amenity}`}>{amenity}</AmenityTag>
                  ))}
                </AmenitiesList>
              )}

              {room.houseRules && room.houseRules.length > 0 && (
                <HouseRulesList>
                  {room.houseRules.map((rule, index) => (
                    <HouseRuleItem key={`${room._id}-rule-${index}-${rule}`}>
                      <FaCheck /> {rule}
                    </HouseRuleItem>
                  ))}
                </HouseRulesList>
              )}

              <ActionButtons>
                <ActionButton
                  key={`${room._id}-edit`}
                  className="edit"
                  onClick={() => {
                    setEditingRoom(room);
                    setShowForm(true);
                  }}
                >
                  <FaEdit />
                </ActionButton>
                <ActionButton
                  key={`${room._id}-delete`}
                  className="delete"
                  onClick={() => handleDeleteRoom(room._id)}
                >
                  <FaTrash />
                </ActionButton>
              </ActionButtons>
            </RoomInfo>
          </RoomCard>
        ))}
      </RoomsGrid>

      {showForm && (
        <RoomForm
          room={editingRoom}
          onSubmit={handleFormSubmit}
          onCancel={handleCancel}
        />
      )}
    </DashboardContainer>
  );
};

export default RoomsDashboard; 