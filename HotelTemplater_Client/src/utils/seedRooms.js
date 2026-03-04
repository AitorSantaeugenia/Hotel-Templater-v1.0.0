import axios from 'axios';
import { API_URL } from '../config';
import { sampleRooms } from '../data/sampleRooms';

export const seedSampleRooms = async () => {
    try {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('No authentication token found');
        }

        // Delete existing rooms first
        await axios.delete(`${API_URL}/dashboard/rooms/all`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        // Add sample rooms
        for (const room of sampleRooms) {
            await axios.post(`${API_URL}/dashboard/rooms`, room, {
                headers: { Authorization: `Bearer ${token}` }
            });
        }

        return { success: true, message: 'Sample rooms added successfully' };
    } catch (error) {
        console.error('Error seeding rooms:', error);
        return { 
            success: false, 
            message: error.response?.data?.message || 'Failed to add sample rooms' 
        };
    }
}; 