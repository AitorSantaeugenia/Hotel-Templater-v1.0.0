import axios from 'axios';
import authHeader from './auth-header';

const API_URL = 'http://localhost:5000/api/dashboard/rooms';

class RoomService {
    getAllRoomTypes() {
        return axios.get(API_URL, { headers: authHeader() });
    }

    getRoomType(id) {
        return axios.get(`${API_URL}/${id}`, { headers: authHeader() });
    }

    createRoomType(roomData) {
        const formattedData = {
            name: roomData.name,
            type: roomData.type,
            floor: parseInt(roomData.floor),
            roomNumber: roomData.roomNumber,
            maxGuests: parseInt(roomData.maxGuests),
            basePrice: parseInt(roomData.basePrice),
            bedType: roomData.bedType,
            viewType: roomData.viewType,
            size: parseInt(roomData.size),
            description: roomData.description,
            initialQuantity: parseInt(roomData.initialQuantity) || 1,
            status: "Available",
            isActive: false,
            amenities: roomData.amenities || [],
            houseRules: roomData.houseRules || [],
            images: roomData.images || []
        };

        console.log('Sending room data:', formattedData);
        return axios.post(API_URL, formattedData, { headers: authHeader() })
            .catch(error => {
                // Check if it's a MongoDB duplicate key error
                if (error.response?.data?.error?.includes('E11000 duplicate key error') && 
                    error.response?.data?.error?.includes('roomNumber')) {
                    throw new Error(`A room with number ${roomData.roomNumber} already exists. Please choose a different number.`);
                }
                // If not a duplicate error, throw the original error
                throw new Error(error.response?.data?.error || 'Error creating room');
            });
    }

    updateRoomType(id, roomData) {
        const formattedData = {
            name: roomData.name,
            type: roomData.type,
            floor: parseInt(roomData.floor),
            roomNumber: roomData.roomNumber,
            maxGuests: parseInt(roomData.maxGuests),
            basePrice: parseInt(roomData.basePrice),
            bedType: roomData.bedType,
            viewType: roomData.viewType,
            size: parseInt(roomData.size),
            description: roomData.description,
            initialQuantity: parseInt(roomData.initialQuantity) || 1,
            status: "Available",
            isActive: false,
            amenities: roomData.amenities || [],
            houseRules: roomData.houseRules || [],
            images: roomData.images || []
        };

        console.log('Updating room data:', formattedData);
        return axios.put(`${API_URL}/${id}`, formattedData, { headers: authHeader() })
            .catch(error => {
                // Check if it's a MongoDB duplicate key error
                if (error.response?.data?.error?.includes('E11000 duplicate key error') && 
                    error.response?.data?.error?.includes('roomNumber')) {
                    throw new Error(`A room with number ${roomData.roomNumber} already exists. Please choose a different number.`);
                }
                // If not a duplicate error, throw the original error
                throw new Error(error.response?.data?.error || 'Error updating room');
            });
    }

    deleteRoomType(id) {
        return axios.delete(`${API_URL}/${id}`, { headers: authHeader() });
    }

    checkRoomNumber(roomNumber) {
        return axios.get(`${API_URL}/check/${roomNumber}`, { headers: authHeader() })
            .then(response => {
                // La respuesta siempre será 200, pero necesitamos verificar el campo exists
                return response.data;
            })
            .catch(error => {
                console.error('Error checking room number:', error);
                throw error;
            });
    }
}

export default new RoomService(); 