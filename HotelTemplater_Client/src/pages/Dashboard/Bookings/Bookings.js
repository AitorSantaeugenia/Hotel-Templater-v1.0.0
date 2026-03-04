import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { FaCalendarAlt, FaSpinner } from 'react-icons/fa';
import axios from 'axios';
import { API_URL } from '../../../config';

const BookingsContainer = styled.div`
  padding: 20px;

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const BookingsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    margin-bottom: 14px;
  }
`;

const BookingsTitle = styled.h2`
  color: #2c3e50;
  margin: 0;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const TableWrap = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

const Table = styled.table`
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 0.9rem;

  th, td {
    padding: 12px 14px;
    text-align: left;
    border-bottom: 1px solid #eee;
  }

  @media (max-width: 768px) {
    font-size: 0.8rem;
    th, td {
      padding: 8px 10px;
    }
  }

  th {
    background: #f8f9fa;
    color: #495057;
    font-weight: 600;
  }
  tr:hover { background: #f8f9fa; }
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
  background: ${p => p.paid ? '#d4edda' : '#fff3cd'};
  color: ${p => p.paid ? '#155724' : '#856404'};
`;

const LoadingWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  color: #6c757d;
`;

const EmptyMessage = styled.p`
  text-align: center;
  padding: 2rem;
  color: #6c757d;
`;

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      setLoading(false);
      setError('Not authenticated');
      return;
    }
    axios
      .get(`${API_URL}/bookings`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setBookings(Array.isArray(res.data) ? res.data : []);
        setError(null);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Failed to load bookings');
        setBookings([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (d) => {
    if (!d) return '—';
    const date = new Date(d);
    return isNaN(date.getTime()) ? '—' : date.toLocaleDateString();
  };

  const guestName = (b) => b.userId?.name || b.guestDetails?.contactEmail || '—';
  const guestEmail = (b) => b.userId?.email || b.guestDetails?.contactEmail || '—';
  const roomName = (b) => b.roomTypeId?.name || '—';

  return (
    <BookingsContainer>
      <BookingsHeader>
        <FaCalendarAlt size={24} color="#3498db" />
        <BookingsTitle>Bookings Management</BookingsTitle>
      </BookingsHeader>
      <TableWrap>
        {loading ? (
          <LoadingWrap>
            <FaSpinner className="fa-spin" size={24} style={{ marginRight: 8 }} />
            Loading bookings...
          </LoadingWrap>
        ) : error ? (
          <EmptyMessage>{error}</EmptyMessage>
        ) : bookings.length === 0 ? (
          <EmptyMessage>No bookings yet.</EmptyMessage>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Guest</th>
                <th>Email</th>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Guests</th>
                <th>Total</th>
                <th>Status</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{guestName(b)}</td>
                  <td>{guestEmail(b)}</td>
                  <td>{roomName(b)}</td>
                  <td>{formatDate(b.checkIn)}</td>
                  <td>{formatDate(b.checkOut)}</td>
                  <td>{b.guestDetails?.numberOfGuests ?? '—'}</td>
                  <td>${b.totalPrice}</td>
                  <td>{b.status}</td>
                  <td>
                    <StatusBadge paid={b.paymentStatus === 'paid'}>{b.paymentStatus || 'pending'}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </TableWrap>
    </BookingsContainer>
  );
};

export default Bookings;
