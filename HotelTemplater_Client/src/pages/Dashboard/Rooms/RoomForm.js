import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { toast } from 'react-toastify';
import { useHistory, useParams } from 'react-router-dom';
import RoomService from '../../../services/room.service';

const FormOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
`;

const FormContainer = styled.div`
  background: white;
  padding: 40px;
  border-radius: 16px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  position: relative;
`;

const FormTitle = styled.h2`
  margin: 0 0 30px 0;
  color: #2c3e50;
  font-size: 24px;
  font-weight: 600;
  text-align: center;
  position: relative;
  padding-bottom: 15px;

  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: #3498db;
    border-radius: 2px;
  }
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: #34495e;
  font-weight: 500;
  font-size: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid ${props => props.hasError ? '#e74c3c' : '#e0e0e0'};
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;
  appearance: textfield;
  -moz-appearance: textfield;
  -webkit-appearance: textfield;
  color: #000000;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type=number] {
    -moz-appearance: textfield;
    appearance: textfield;
    background: white;
    color: #000000;
  }

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#e74c3c' : '#3498db'};
    background: white;
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(231, 76, 60, 0.1)' : 'rgba(52, 152, 219, 0.1)'};
  }

  &::placeholder {
    color: #95a5a6;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid ${props => props.hasError ? '#e74c3c' : '#e0e0e0'};
  border-radius: 8px;
  font-size: 16px;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;
  background: #f8f9fa;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#e74c3c' : '#3498db'};
    background: white;
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(231, 76, 60, 0.1)' : 'rgba(52, 152, 219, 0.1)'};
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px;
  border: 2px solid ${props => props.hasError ? '#e74c3c' : '#e0e0e0'};
  border-radius: 8px;
  font-size: 16px;
  background: #f8f9fa;
  cursor: pointer;
  transition: all 0.3s ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%232c3e50' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 40px;
  color: #000000;

  &:focus {
    outline: none;
    border-color: ${props => props.hasError ? '#e74c3c' : '#3498db'};
    background-color: white;
    box-shadow: 0 0 0 3px ${props => props.hasError ? 'rgba(231, 76, 60, 0.1)' : 'rgba(52, 152, 219, 0.1)'};
  }
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
  position: relative;
`;

const ErrorMessage = styled.span`
  color: #e74c3c;
  font-size: 12px;
  margin-top: 5px;
  display: block;
  font-weight: 500;
  padding: 4px 0;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const GeneralErrorMessage = styled.div`
  color: #e74c3c;
  font-size: 14px;
  margin: 20px 0;
  padding: 12px;
  background-color: rgba(231, 76, 60, 0.1);
  border-radius: 8px;
  border-left: 4px solid #e74c3c;
  font-weight: 500;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
`;

const Button = styled.button`
  background-color: ${props => props.isError ? '#ff4444' : '#3498db'};
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: 120px;

  &:hover:not(:disabled) {
    background-color: ${props => props.isError ? '#cc0000' : '#2980b9'};
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
  }

  &:disabled {
    background-color: #bdc3c7;
    cursor: not-allowed;
  }
`;

const RoomForm = ({ onCancel, onRoomCreated }) => {
    const history = useHistory();
    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: '',
        type: 'Standard',
        floor: '',
        roomNumber: '',
        maxGuests: '',
        basePrice: '',
        bedType: 'Single',
        viewType: 'City View',
        size: '',
        description: '',
        initialQuantity: 1,
        status: 'Available',
        isActive: false,
        amenities: [],
        houseRules: [],
        images: []
    });
    const [errors, setErrors] = useState({});
    const [roomNumberError, setRoomNumberError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const modalRef = useRef(null);

    useEffect(() => {
        if (id) {
            const fetchRoom = async () => {
                try {
                    const response = await RoomService.getRoomType(id);
                    setFormData(response.data);
                } catch (error) {
                    toast.error('Error loading room data');
                    history.push('/dashboard/rooms');
                }
            };
            fetchRoom();
        }
    }, [id, history]);

    const validateRoomNumber = (floor, roomNumber) => {
        if (!floor || !roomNumber) return '';
        
        const expectedPrefix = floor.toString();
        if (!roomNumber.startsWith(expectedPrefix)) {
            return `Room number must start with ${expectedPrefix} for floor ${floor}`;
        }
        return '';
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        let processedValue = value;
        
        if (type === 'number') {
            processedValue = value === '' ? '' : parseInt(value);
        } else if (name === 'basePrice') {
            processedValue = value === '' ? '' : parseFloat(value);
        } else if (name === 'amenities' || name === 'houseRules' || name === 'images') {
            // Convertir string de valores separados por comas en array
            processedValue = value.split(',').map(item => item.trim()).filter(item => item);
        }

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : processedValue
        }));

        if (name === 'floor' || name === 'roomNumber') {
            const floor = name === 'floor' ? value : formData.floor;
            const roomNumber = name === 'roomNumber' ? value : formData.roomNumber;
            setRoomNumberError(validateRoomNumber(floor, roomNumber));
        }
    };

    const validateForm = async () => {
        const newErrors = {};
        let hasErrors = false;
        
        // Validar campos requeridos
        if (!formData.name) {
            newErrors.name = 'Name is required';
            toast.error('Name is required');
            hasErrors = true;
        }
        if (!formData.type) {
            newErrors.type = 'Type is required';
            toast.error('Type is required');
            hasErrors = true;
        }
        if (!formData.floor) {
            newErrors.floor = 'Floor is required';
            toast.error('Floor is required');
            hasErrors = true;
        }
        if (!formData.roomNumber) {
            newErrors.roomNumber = 'Room number is required';
            toast.error('Room number is required');
            hasErrors = true;
        }
        if (!formData.maxGuests) {
            newErrors.maxGuests = 'Max guests is required';
            toast.error('Max guests is required');
            hasErrors = true;
        }
        if (!formData.basePrice) {
            newErrors.basePrice = 'Base price is required';
            toast.error('Base price is required');
            hasErrors = true;
        }
        if (!formData.bedType) {
            newErrors.bedType = 'Bed type is required';
            toast.error('Bed type is required');
            hasErrors = true;
        }
        if (!formData.viewType) {
            newErrors.viewType = 'View type is required';
            toast.error('View type is required');
            hasErrors = true;
        }
        if (!formData.size) {
            newErrors.size = 'Size is required';
            toast.error('Size is required');
            hasErrors = true;
        }
        if (!formData.description) {
            newErrors.description = 'Description is required';
            toast.error('Description is required');
            hasErrors = true;
        }

        // Validaciones específicas
        if (formData.maxGuests && (isNaN(formData.maxGuests) || formData.maxGuests < 1)) {
            newErrors.maxGuests = 'Max guests must be a positive number';
            toast.error('Max guests must be a positive number');
            hasErrors = true;
        }
        if (formData.basePrice && (isNaN(formData.basePrice) || formData.basePrice < 0)) {
            newErrors.basePrice = 'Base price must be a positive number';
            toast.error('Base price must be a positive number');
            hasErrors = true;
        }
        if (formData.size && (isNaN(formData.size) || formData.size < 0)) {
            newErrors.size = 'Size must be a positive number';
            toast.error('Size must be a positive number');
            hasErrors = true;
        }

        // Validar número de habitación
        if (formData.floor && formData.roomNumber) {
            try {
                const response = await RoomService.checkRoomNumber(formData.roomNumber);
                // Verificar si la habitación ya existe
                if (response.data && response.data.exists) {
                    newErrors.roomNumber = `Room number ${formData.roomNumber} already exists`;
                    toast.error(`Room number ${formData.roomNumber} already exists`);
                    hasErrors = true;
                }
            } catch (error) {
                console.error('Error checking room number:', error);
                // Si el error es 404, significa que la habitación no existe (lo cual es bueno)
                if (error.response && error.response.status === 404) {
                    // No hay error, la habitación está disponible
                } else {
                    newErrors.roomNumber = 'Error checking room number availability';
                    toast.error('Error checking room number availability');
                    hasErrors = true;
                }
            }
        }

        setErrors(newErrors);
        return !hasErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic validation
        if (!formData.name || !formData.type || !formData.floor || !formData.roomNumber || 
            !formData.maxGuests || !formData.basePrice || !formData.bedType || 
            !formData.viewType || !formData.size || !formData.description) {
            toast.error('Please fill in all required fields');
            return;
        }

        try {
            const roomData = {
                ...formData,
                floor: parseInt(formData.floor),
                maxGuests: parseInt(formData.maxGuests),
                basePrice: parseInt(formData.basePrice),
                size: parseInt(formData.size),
                initialQuantity: parseInt(formData.initialQuantity),
                status: "Available",
                isActive: false
            };

            console.log('Submitting room data:', roomData);
            
            let response;
            if (id) {
                response = await RoomService.updateRoomType(id, roomData);
                toast.success('Room updated successfully');
            } else {
                response = await RoomService.createRoomType(roomData);
                toast.success('Room created successfully');
            }
            
            // Close the modal
            onCancel();
            
            // Update the parent component's state with the new room
            if (onRoomCreated) {
                onRoomCreated(response.data);
            }
        } catch (error) {
            console.error('Error saving room:', error);
            toast.error(error.message || 'Error saving room');
        }
    };

    // Manejar clic fuera del modal
    const handleClickOutside = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            onCancel();
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const isValidImageUrl = (url) => {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    };

    return (
        <FormOverlay>
            <FormContainer ref={modalRef}>
                <FormTitle>{id ? 'Edit Room' : 'New Room'}</FormTitle>
                <form onSubmit={handleSubmit}>
                    <FormGroup hasError={!!errors.name}>
                        <Label htmlFor="name">Name *</Label>
                        <Input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter room name"
                            hasError={!!errors.name}
                        />
                        {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.type}>
                        <Label htmlFor="type">Type *</Label>
                        <Select
                            id="type"
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            required
                            hasError={!!errors.type}
                        >
                            <option value="">Select a type</option>
                            <option value="Standard">Standard</option>
                            <option value="Suite">Suite</option>
                            <option value="Deluxe">Deluxe</option>
                            <option value="Presidential">Presidential</option>
                        </Select>
                        {errors.type && <ErrorMessage>{errors.type}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.floor}>
                        <Label htmlFor="floor">Floor *</Label>
                        <Input
                            type="number"
                            id="floor"
                            name="floor"
                            value={formData.floor}
                            onChange={handleChange}
                            min="1"
                            required
                        />
                        {errors.floor && <ErrorMessage>{errors.floor}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup>
                        <Label>Room Number *</Label>
                        <Input
                            type="text"
                            name="roomNumber"
                            value={formData.roomNumber}
                            onChange={handleChange}
                            hasError={!!roomNumberError}
                            placeholder="Enter room number"
                            required
                        />
                        {roomNumberError && <ErrorMessage>{roomNumberError}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.bedType}>
                        <Label htmlFor="bedType">Bed Type *</Label>
                        <Select
                            id="bedType"
                            name="bedType"
                            value={formData.bedType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select bed type</option>
                            <option value="Single">Single</option>
                            <option value="Double">Double</option>
                            <option value="Queen">Queen</option>
                            <option value="King">King</option>
                        </Select>
                        {errors.bedType && <ErrorMessage>{errors.bedType}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.maxGuests}>
                        <Label htmlFor="maxGuests">Max Guests *</Label>
                        <Input
                            type="number"
                            id="maxGuests"
                            name="maxGuests"
                            value={formData.maxGuests}
                            onChange={handleChange}
                            min="1"
                            required
                            placeholder="Enter maximum number of guests"
                        />
                        {errors.maxGuests && <ErrorMessage>{errors.maxGuests}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.basePrice}>
                        <Label htmlFor="basePrice">Base Price *</Label>
                        <Input
                            type="number"
                            id="basePrice"
                            name="basePrice"
                            value={formData.basePrice}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                            placeholder="Enter base price"
                        />
                        {errors.basePrice && <ErrorMessage>{errors.basePrice}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.size}>
                        <Label htmlFor="size">Size (m²) *</Label>
                        <Input
                            type="number"
                            id="size"
                            name="size"
                            value={formData.size}
                            onChange={handleChange}
                            min="0"
                            required
                            placeholder="Enter room size in square meters"
                        />
                        {errors.size && <ErrorMessage>{errors.size}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.viewType}>
                        <Label htmlFor="viewType">View Type *</Label>
                        <Select
                            id="viewType"
                            name="viewType"
                            value={formData.viewType}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select view type</option>
                            <option value="City View">City View</option>
                            <option value="Sea View">Ocean View</option>
                            <option value="Garden View">Garden View</option>
                            <option value="Mountain View">Mountain View</option>
                            <option value="Pool View">Pool View</option>
                            <option value="No View">No View</option>
                        </Select>
                        {errors.viewType && <ErrorMessage>{errors.viewType}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup hasError={!!errors.images}>
                        <Label htmlFor="images">Image URL *</Label>
                        <Input
                            type="url"
                            id="images"
                            name="images"
                            value={formData.images}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                            hasError={!!errors.images}
                        />
                        {errors.images && <ErrorMessage>{errors.images}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup>
                        <Label htmlFor="amenities">Amenities (comma-separated)</Label>
                        <Input
                            type="text"
                            id="amenities"
                            name="amenities"
                            value={formData.amenities}
                            onChange={handleChange}
                            placeholder="WiFi, TV, Air Conditioning, etc."
                        />
                    </FormGroup>

                    <FormGroup>
                        <Label htmlFor="houseRules">House Rules (comma-separated)</Label>
                        <Input
                            type="text"
                            id="houseRules"
                            name="houseRules"
                            value={formData.houseRules}
                            onChange={handleChange}
                            placeholder="No smoking, No pets, etc."
                        />
                    </FormGroup>

                    <FormGroup hasError={!!errors.description}>
                        <Label htmlFor="description">Description *</Label>
                        <TextArea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            placeholder="Enter room description"
                            hasError={!!errors.description}
                        />
                        {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
                    </FormGroup>

                    <FormGroup>
                        <Label>
                            <Input
                                type="checkbox"
                                name="isActive"
                                checked={formData.isActive}
                                onChange={handleChange}
                            />
                            Active
                        </Label>
                    </FormGroup>

                    {Object.keys(errors).length > 0 && (
                        <GeneralErrorMessage>
                            Please correct the errors before submitting the form
                        </GeneralErrorMessage>
                    )}

                    <ButtonGroup>
                        <Button type="button" onClick={onCancel} disabled={isLoading}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? 'Saving...' : (id ? 'Update' : 'Create')}
                        </Button>
                    </ButtonGroup>
                </form>
            </FormContainer>
        </FormOverlay>
    );
};

export default RoomForm; 