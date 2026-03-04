import React, { useState, useEffect } from 'react';
import RoomCard from './RoomCard';
import RoomForm from './RoomForm';
import RoomService from '../../../services/room.service';
import { toast } from 'react-toastify';

const Rooms = () => {
    const [rooms, setRooms] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRooms();
    }, []);

    const loadRooms = async () => {
        try {
            const response = await RoomService.getAllRoomTypes();
            setRooms(response.data);
        } catch (error) {
            console.error('Error loading rooms:', error);
            toast.error('Error loading rooms');
        } finally {
            setLoading(false);
        }
    };

    const handleRoomCreated = (newRoom) => {
        setRooms(prevRooms => [...prevRooms, newRoom]);
        setShowModal(false);
    };

    const handleDelete = async (id) => {
        try {
            await RoomService.deleteRoomType(id);
            setRooms(prevRooms => prevRooms.filter(room => room._id !== id));
            toast.success('Room deleted successfully');
        } catch (error) {
            console.error('Error deleting room:', error);
            toast.error(error.message || 'Error deleting room');
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Rooms</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    Add Room
                </button>
            </div>

            {/* Rooms List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map(room => (
                    <RoomCard key={room._id} room={room} onDelete={handleDelete} />
                ))}
            </div>

            {/* Add Room Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg w-full max-w-2xl">
                        <RoomForm 
                            onCancel={() => setShowModal(false)} 
                            onRoomCreated={handleRoomCreated}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Rooms; 