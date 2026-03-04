import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import styled from 'styled-components';
import { API_URL } from '../../config';

const Container = styled.div`
    width: 100%;
    max-width: 1000px;
    margin: 2rem auto;
    padding: 2rem;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

    @media (max-width: 768px) {
        margin: 1.5rem auto;
        padding: 1.5rem 1.25rem;
    }
`;

const Title = styled.h2`
    color: #333;
    margin-bottom: 2rem;
    text-align: center;
`;

const Form = styled.form`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;
`;

const FormGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
`;

const Label = styled.label`
    font-weight: 500;
    color: #555;
    display: block;
    width: 100%;
`;

const Input = styled.input`
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    width: 100%;

    &:focus {
        outline: none;
        border-color: #e74c3c;
    }
`;

const TextArea = styled.textarea`
    padding: 0.8rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    min-height: 100px;
    resize: vertical;
    width: 100%;

    &:focus {
        outline: none;
        border-color: #e74c3c;
    }
`;

const Button = styled.button`
    background: #e74c3c;
    color: white;
    border: none;
    padding: 1rem;
    border-radius: 4px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background: #c0392b;
    }

    &:disabled {
        background: #ccc;
        cursor: not-allowed;
    }
`;

const BookingSummary = styled.div`
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 4px;
    margin-bottom: 2rem;
`;

const SummaryItem = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    
    &:last-child {
        margin-bottom: 0;
        padding-top: 0.5rem;
        border-top: 1px solid #ddd;
        font-weight: 600;
    }
`;

function BookingDetails() {
    const history = useHistory();
    const [isLoading, setIsLoading] = useState(false);
    const [bookingData, setBookingData] = useState(null);
    const [formData, setFormData] = useState({
        guestNames: '',
        contactEmail: '',
        contactPhone: '',
        specialRequests: ''
    });

    useEffect(() => {
        const pendingBooking = localStorage.getItem('pendingBooking');
        if (!pendingBooking) {
            history.push('/');
            return;
        }
        setBookingData(JSON.parse(pendingBooking));
    }, [history]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (!bookingData) {
                toast.error('No booking data found. Please start again.');
                history.push('/');
                return;
            }

            // Prepare the final booking data for the API
            const finalBookingData = {
                roomTypeId: bookingData.roomTypeId,
                checkIn: bookingData.checkIn,
                checkOut: bookingData.checkOut,
                numberOfRooms: bookingData.numberOfRooms || 1,
                guestDetails: {
                    numberOfGuests: bookingData.guestDetails?.numberOfGuests || 1,
                    guestNames: formData.guestNames
                        .split(',')
                        .map(name => name.trim())
                        .filter(Boolean),
                    contactEmail: formData.contactEmail,
                    contactPhone: formData.contactPhone
                },
                specialRequests: formData.specialRequests
            };

            const token = localStorage.getItem('authToken');
            if (!token) {
                toast.error('Please log in to complete your booking');
                history.push('/login', { from: '/booking-details' });
                return;
            }
            const authHeader = { headers: { Authorization: `Bearer ${token}` } };

            // Create the booking (pending payment)
            const bookingResponse = await axios.post(`${API_URL}/bookings`, finalBookingData, authHeader);
            const createdBooking = bookingResponse.data;

            // Create Stripe Checkout session
            const sessionResponse = await axios.post(
                `${API_URL}/bookings/${createdBooking._id}/create-checkout-session`,
                {},
                authHeader
            );

            // Redirect to Stripe Checkout
            window.location.href = sessionResponse.data.url;
        } catch (error) {
            console.error('Error creating booking:', error);
            toast.error(error.response?.data?.message || 'Error starting payment for your booking');
        } finally {
            setIsLoading(false);
        }
    };

    if (!bookingData) {
        return <Container>Loading...</Container>;
    }

    return (
        <Container>
            <Title>Complete Your Booking</Title>

            <BookingSummary>
                <SummaryItem>
                    <span>Check-in:</span>
                    <span>{new Date(bookingData.checkIn).toLocaleDateString()}</span>
                </SummaryItem>
                <SummaryItem>
                    <span>Check-out:</span>
                    <span>{new Date(bookingData.checkOut).toLocaleDateString()}</span>
                </SummaryItem>
                <SummaryItem>
                    <span>Number of Guests:</span>
                    <span>{bookingData.guestDetails.numberOfGuests}</span>
                </SummaryItem>
                <SummaryItem>
                    <span>Number of Rooms:</span>
                    <span>{bookingData.numberOfRooms}</span>
                </SummaryItem>
                {bookingData.pricing && (
                    <>
                        <SummaryItem>
                            <span>Nights:</span>
                            <span>{bookingData.pricing.nights}</span>
                        </SummaryItem>
                        <SummaryItem>
                            <span>Price per Night:</span>
                            <span>${bookingData.pricing.pricePerNight}</span>
                        </SummaryItem>
                        <SummaryItem>
                            <span>Estimated Total:</span>
                            <span>${bookingData.totalPrice}</span>
                        </SummaryItem>
                    </>
                )}
            </BookingSummary>

            <Form onSubmit={handleSubmit}>
                <FormGroup>
                    <Label>Guest Names (comma-separated)</Label>
                    <Input
                        type="text"
                        name="guestNames"
                        value={formData.guestNames}
                        onChange={handleChange}
                        placeholder="John Doe, Jane Doe"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label>Contact Email</Label>
                    <Input
                        type="email"
                        name="contactEmail"
                        value={formData.contactEmail}
                        onChange={handleChange}
                        placeholder="email@example.com"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label>Contact Phone</Label>
                    <Input
                        type="tel"
                        name="contactPhone"
                        value={formData.contactPhone}
                        onChange={handleChange}
                        placeholder="+1234567890"
                        required
                    />
                </FormGroup>

                <FormGroup>
                    <Label>Special Requests (optional)</Label>
                    <TextArea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        placeholder="Any special requests or preferences..."
                    />
                </FormGroup>

                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Creating Booking...' : 'Complete Booking'}
                </Button>
            </Form>
        </Container>
    );
}

export default BookingDetails; 