import React, { useState, useEffect } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import styled from 'styled-components';
import { FaCheckCircle } from 'react-icons/fa';
import { API_URL } from '../../config';

const Container = styled.div`
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    text-align: center;
`;

const SuccessIcon = styled(FaCheckCircle)`
    color: #2ecc71;
    font-size: 4rem;
    margin-bottom: 1rem;
`;

const Title = styled.h2`
    color: #333;
    margin-bottom: 2rem;
`;

const BookingDetails = styled.div`
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 4px;
    margin-bottom: 2rem;
    text-align: left;
`;

const DetailItem = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    padding: 0.5rem 0;
    border-bottom: 1px solid #ddd;
    
    &:last-child {
        border-bottom: none;
    }
`;

const Button = styled(Link)`
    display: inline-block;
    background: #e74c3c;
    color: white;
    text-decoration: none;
    padding: 1rem 2rem;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
        background: #c0392b;
    }
`;

const DownloadButton = styled.button`
    display: inline-block;
    margin-left: 1rem;
    background: #34495e;
    color: white;
    border: none;
    padding: 0.9rem 1.8rem;
    border-radius: 4px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
        background: #2c3e50;
    }
`;

function BookingConfirmation() {
    const { bookingId } = useParams();
    const location = useLocation();
    const [booking, setBooking] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAndConfirmBooking = async () => {
            try {
                const params = new URLSearchParams(location.search);
                const sessionId = params.get('session_id');

                if (sessionId) {
                    const confirmResponse = await axios.post(
                        `${API_URL}/bookings/${bookingId}/confirm-payment`,
                        { sessionId }
                    );
                    setBooking(confirmResponse.data);
                } else {
                    const response = await axios.get(`${API_URL}/bookings/${bookingId}`);
                    setBooking(response.data);
                }

                try {
                    localStorage.removeItem('pendingBooking');
                } catch (err) {
                    // ignore localStorage errors
                }
            } catch (error) {
                console.error('Error fetching booking:', error);
                setError(error.response?.data?.message || 'Error fetching booking');
            } finally {
                setIsLoading(false);
            }
        };

        fetchAndConfirmBooking();
    }, [bookingId, location.search]);

    const handleDownloadInvoice = () => {
        window.print();
    };

    if (isLoading) {
        return <Container>Loading...</Container>;
    }

    if (!booking) {
        return (
            <Container>
                <Title>{error || 'Booking not found'}</Title>
                <Button to="/">Return to Home</Button>
            </Container>
        );
    }

    return (
        <Container>
            <SuccessIcon />
            <Title>Booking Confirmed!</Title>

            <BookingDetails>
                <DetailItem>
                    <strong>Booking Reference:</strong>
                    <span>{booking._id}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Check-in:</strong>
                    <span>{new Date(booking.checkIn).toLocaleDateString()}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Check-out:</strong>
                    <span>{new Date(booking.checkOut).toLocaleDateString()}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Number of Guests:</strong>
                    <span>{booking.guestDetails.numberOfGuests}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Number of Rooms:</strong>
                    <span>{booking.numberOfRooms}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Total Price:</strong>
                    <span>${booking.totalPrice}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Status:</strong>
                    <span>{booking.status}</span>
                </DetailItem>
                <DetailItem>
                    <strong>Payment Status:</strong>
                    <span>{booking.paymentStatus}</span>
                </DetailItem>
            </BookingDetails>

            <div>
                <Button to="/profile#bookings">View My Bookings</Button>
                <DownloadButton type="button" onClick={handleDownloadInvoice}>
                    Download Invoice (PDF/Print)
                </DownloadButton>
            </div>
        </Container>
    );
}

export default BookingConfirmation; 