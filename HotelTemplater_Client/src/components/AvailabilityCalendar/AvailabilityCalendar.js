import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useHistory } from 'react-router-dom';
import { useAuth } from '../../context/auth.context';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import styled from 'styled-components';
import axios from 'axios';
import { API_URL } from '../../config';
import { 
    format, 
    addDays, 
    startOfMonth, 
    endOfMonth, 
    eachDayOfInterval, 
    isSameMonth, 
    subMonths, 
    addMonths,
    startOfWeek,
    endOfWeek,
    isSameDay,
    parseISO,
    startOfDay,
    isBefore
} from 'date-fns';

const Container = styled.div`
    max-width: 1200px;
    margin: 2rem auto;
    padding: 2rem;
    background: white;
    border-radius: 15px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;

    @media (max-width: 768px) {
        margin: 1rem;
        padding: 1rem;
    }
`;

const Title = styled.h2`
    color: #2c3e50;
    margin-bottom: 2rem;
    text-align: center;
    font-size: 2rem;
    font-weight: 600;
    position: relative;
    padding-bottom: 1rem;

    &:after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 100px;
        height: 3px;
        background: #e74c3c;
    }
`;

const CalendarHeader = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    text-align: center;
    font-weight: 600;
    margin-bottom: 0.65rem;
    padding: 0.5rem 0.65rem;
    background: #f8f9fa;
    border-radius: 6px;
    color: #2c3e50;
    font-size: 0.875rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
`;

const CalendarWrapper = styled.div`
    max-width: 475px;
    margin: 0 auto;
    width: 100%;
`;

const CalendarGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 0.45rem;
    padding: 0.65rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
`;

const DragInstruction = styled.div`
    text-align: center;
    padding: 0.65rem 0.95rem;
    margin-bottom: 0.65rem;
    background: linear-gradient(135deg, #e8f4fd 0%, #f0f7ff 100%);
    border: 1px solid #b8d4ee;
    border-radius: 6px;
    color: #2c3e50;
    font-size: 1rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    flex-wrap: wrap;
`;

const RangeInfoBill = styled.div`
    margin-top: 0;
    padding: 1.25rem 1.5rem;
    background: #f8f9fa;
    border-radius: 10px;
    border: 1px solid #e9ecef;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
`;

const RangeInfoTitle = styled.h4`
    margin: 0 0 1rem;
    color: #2c3e50;
    font-size: 1.1rem;
    font-weight: 600;
    padding-bottom: 0.5rem;
    border-bottom: 2px solid #e74c3c;
`;

const RangeInfoRow = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.4rem 0;
    font-size: 0.95rem;
    color: #495057;
`;

const RangeInfoLabel = styled.span`
    font-weight: 500;
    color: #6c757d;
`;

const RangeInfoValue = styled.span`
    font-weight: 600;
    color: #2c3e50;
`;

const DayCell = styled.div`
    aspect-ratio: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    font-size: 1.05rem;
    cursor: ${props => props.isPast || props.status === 'booked' || props.status === 'reserved' || props.status === 'maintenance' ? 'not-allowed' : 'pointer'};
    opacity: ${props => props.isAdjacentMonth ? 0.5 : 1};
    transition: all 0.2s ease;
    position: relative;
    font-weight: 500;
    color: ${props => {
        if (props.isSelected) return 'white';
        if (props.isPast) return '#95a5a6';
        return '#2c3e50';
    }};
    background-color: ${props => {
        if (props.isPast) return '#ecf0f1';
        if (props.isSelected) return '#2563eb';
        if (props.isInRange) return '#dbeafe';
        switch (props.status) {
            case 'available': return '#e8f5e9';
            case 'maintenance': return '#fff59d';
            case 'reserved': return '#f3e5f5';
            case 'booked': return '#ffebee';
            default: return '#e8f5e9';
        }
    }};

    &:hover {
        transform: ${props => (props.isPast || props.status === 'booked' || props.status === 'reserved' || props.status === 'maintenance') ? 'none' : 'scale(1.05)'};
        box-shadow: ${props => (props.isPast || props.status === 'booked' || props.status === 'reserved' || props.status === 'maintenance') ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.1)'};
    }
`;

const DateNumber = styled.div`
    font-weight: bold;
    margin-bottom: 0.25rem;
`;

const ButtonContainer = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 2rem;
`;

const Button = styled.button`
    background: #e74c3c;
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &:hover {
        background: #c0392b;
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(231, 76, 60, 0.2);
    }

    &:disabled {
        background: #95a5a6;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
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

const MonthNavigation = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.65rem;
    padding: 0.65rem 0.75rem;
    background: #f8f9fa;
    border-radius: 6px;
`;

const MonthTitle = styled.h3`
    margin: 0;
    color: #2c3e50;
    font-size: 1.25rem;
    font-weight: 600;
`;

const NavButton = styled.button`
    background: #e74c3c;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 6px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &:hover {
        background: #c0392b;
        transform: translateY(-2px);
    }

    &:disabled {
        background: #95a5a6;
        cursor: not-allowed;
        transform: none;
    }
`;

const RoomTypeSelect = styled.select`
    width: 100%;
    padding: 1rem;
    margin-bottom: 1.5rem;
    border: 2px solid #e0e0e0;
    border-radius: 8px;
    font-size: 1rem;
    color: #2c3e50;
    background-color: white;
    transition: all 0.3s ease;
    cursor: pointer;

    &:focus {
        outline: none;
        border-color: #e74c3c;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
    }

    option {
        padding: 1rem;
    }
`;

const SearchInfo = styled.div`
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
`;

const SearchInfoItem = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: white;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    strong {
        color: #2c3e50;
    }
`;

const AvailabilityMessage = styled.div`
    background: ${props => props.type === 'error' ? '#fee2e2' : '#dcfce7'};
    color: ${props => props.type === 'error' ? '#991b1b' : '#166534'};
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    text-align: center;
    font-weight: 500;
    animation: fadeIn 0.3s ease;

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;

const LegendContainer = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1.5rem;
    background: #f8f9fa;
    border-radius: 8px;
    margin-bottom: 1.5rem;
`;

const JumpToSummaryLink = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
    padding: 0.6rem 1.2rem;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;

    &:hover {
        background: #1d4ed8;
        transform: translateY(-1px);
    }
`;

const LegendItem = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: white;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
`;

const LegendColor = styled.div`
    width: 20px;
    height: 20px;
    border-radius: 4px;
    background-color: ${props => {
        switch (props.status) {
            case 'available': return '#4caf50';
            case 'maintenance': return '#fbc02d';
            case 'reserved': return '#9c27b0';
            case 'booked': return '#f44336';
            case 'selected': return '#2563eb';
            case 'range': return '#dbeafe';
            default: return '#4caf50';
        }
    }};
`;

const LegendText = styled.span`
    font-size: 0.9rem;
    color: #2c3e50;
    font-weight: 500;
`;

const LoginPrompt = styled.div`
    text-align: center;
    margin-top: 2rem;
    padding: 2rem;
    background: #f8f9fa;
    border-radius: 8px;
    animation: fadeIn 0.5s ease;

    p {
        margin-bottom: 1.5rem;
        color: #2c3e50;
        font-size: 1.1rem;
    }

    button {
        background: #e74c3c;
        color: white;
        border: none;
        padding: 1rem 2rem;
        border-radius: 8px;
        cursor: pointer;
        font-size: 1rem;
        font-weight: 600;
        transition: all 0.3s ease;

        &:hover {
            background: #c0392b;
            transform: translateY(-2px);
        }
    }
`;

const ReceiptContainer = styled.div`
    background: white;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    padding: 2rem;
    margin: 2rem 0;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    animation: slideUp 0.5s ease;

    @keyframes slideUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;

const ReceiptHeader = styled.div`
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 2px dashed #e0e0e0;
`;

const ReceiptTitle = styled.h3`
    color: #2c3e50;
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
`;

const ReceiptSubtitle = styled.p`
    color: #7f8c8d;
    margin: 0.5rem 0 0;
    font-size: 1rem;
`;

const ReceiptItem = styled.div`
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid #f0f0f0;
    
    &:last-child {
        border-bottom: none;
        margin-bottom: 0;
        padding-top: 1rem;
        border-top: 2px dashed #e0e0e0;
        font-weight: 600;
        color: #2c3e50;
    }
`;

const ReceiptLabel = styled.span`
    color: #7f8c8d;
    font-weight: 500;
`;

const ReceiptValue = styled.span`
    color: #2c3e50;
    font-weight: ${props => props.bold ? '600' : 'normal'};
`;

const AvailabilityCalendar = () => {
    const location = useLocation();
    const history = useHistory();
    const { isLoggedIn: isUserAuthenticated } = useAuth();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [availabilityData, setAvailabilityData] = useState({});
    const [loading, setLoading] = useState(false);
    const [roomTypeList, setRoomTypeList] = useState([]);
    const [selectedRoomType, setSelectedRoomType] = useState('');
    const [roomPrice, setRoomPrice] = useState(0);
    const [isRangeAvailable, setIsRangeAvailable] = useState(true);
    const [isDragging, setIsDragging] = useState(false);
    const [hoverEndDate, setHoverEndDate] = useState(null);
    const bookingSummaryRef = useRef(null);
    const didJustFinishDragRef = useRef(false);

    // Parse URL parameters (decode for spaces, e.g. "Garden Standard")
    const params = new URLSearchParams(location.search);
    const checkInParam = params.get('checkIn');
    const checkOutParam = params.get('checkOut');
    const guestsParam = params.get('guests');
    const roomTypeParam = params.get('roomType') ? decodeURIComponent(params.get('roomType')) : null;

    const searchData = checkInParam && checkOutParam && guestsParam && roomTypeParam ? {
        checkIn: checkInParam,
        checkOut: checkOutParam,
        guests: guestsParam,
        roomTypeName: roomTypeParam
    } : null;

    const selectedRoomTypeId = roomTypeList.find(r => r.name === selectedRoomType)?._id;
    const roomTypes = [...new Set(roomTypeList.map(r => r.name))].sort();

    useEffect(() => {
        if (checkInParam && checkOutParam) {
            setSelectedDate(parseISO(checkInParam));
            setEndDate(parseISO(checkOutParam));
        }
    }, [checkInParam, checkOutParam]);

    useEffect(() => {
        fetchRoomTypes();
    }, []);

    const fetchRoomTypes = async () => {
        try {
            const response = await axios.get(`${API_URL}/paginas/habitaciones`);
            if (Array.isArray(response.data) && response.data.length > 0) {
                setRoomTypeList(response.data);
                const names = [...new Set(response.data.map(r => r.name))].sort();
                const initialRoomType = (roomTypeParam && names.includes(roomTypeParam)) ? roomTypeParam : (names[0] || roomTypeParam);
                setSelectedRoomType(initialRoomType);
                const selected = response.data.find(r => r.name === initialRoomType);
                setRoomPrice(selected ? (selected.basePrice || selected.price || 0) : 0);
            }
        } catch (error) {
            console.error('Error fetching room types:', error);
            toast.error('Could not load room types');
        }
    };

    useEffect(() => {
        if (selectedRoomTypeId) {
            fetchAvailability();
        }
    }, [selectedRoomTypeId, currentDate]);

    const fetchAvailability = async () => {
        if (!selectedRoomTypeId) return;
        try {
            setLoading(true);
            const start = startOfMonth(currentDate);
            const end = endOfMonth(addMonths(currentDate, 1));

            const response = await axios.post(`${API_URL}/inventory/check-availability-range`, {
                roomTypeId: selectedRoomTypeId,
                startDate: start.toISOString(),
                endDate: end.toISOString(),
                numberOfRooms: 1
            });

            const nextData = {};
            const raw = response.data?.availability || response.data || {};
            Object.entries(raw).forEach(([dateStr, value]) => {
                const isObj = value && typeof value === 'object';
                const available = value === true || (isObj && value.available);
                const status = (isObj && value.status) || (available ? 'available' : 'booked');
                nextData[dateStr] = { status, available };
            });
            setAvailabilityData(nextData);
        } catch (error) {
            console.error('Error fetching availability:', error);
            toast.error('Error loading availability');
        } finally {
            setLoading(false);
        }
    };

    const handleRoomTypeChange = (e) => {
        const newRoomType = e.target.value;
        setSelectedRoomType(newRoomType);
        const params = new URLSearchParams(location.search);
        params.set('roomType', encodeURIComponent(newRoomType));
        history.push(`${location.pathname}?${params.toString()}`);
        const selected = roomTypeList.find(r => r.name === newRoomType);
        setRoomPrice(selected ? (selected.basePrice || selected.price || 0) : 0);
    };

    const todayStart = startOfDay(new Date());

    const isPast = (date) => isBefore(startOfDay(date), todayStart);

    const handleDayMouseDown = (date, status) => {
        if (status === 'booked' || status === 'reserved' || status === 'maintenance' || isPast(date)) return;
        setSelectedDate(date);
        setEndDate(null);
        setHoverEndDate(null);
        setIsDragging(true);
    };

    useEffect(() => {
        if (!isDragging) return;
        const handleDragEnd = () => {
            const effectiveEnd = hoverEndDate || selectedDate;
            if (!selectedDate) {
                setIsDragging(false);
                setHoverEndDate(null);
                return;
            }
            const start = startOfDay(selectedDate);
            const end = startOfDay(effectiveEnd);
            const [rangeStart, rangeEnd] = start <= end ? [start, end] : [end, start];
            let hasUnavailable = false;
            for (let d = new Date(rangeStart); d <= rangeEnd; d.setDate(d.getDate() + 1)) {
                const dateStr = format(d, 'yyyy-MM-dd');
                const status = availabilityData[dateStr]?.status;
                if (status === 'booked' || status === 'reserved' || status === 'maintenance') {
                    hasUnavailable = true;
                    break;
                }
            }
            if (hasUnavailable) {
                toast.error('Cannot select a range that includes booked, reserved or maintenance dates');
            } else {
                didJustFinishDragRef.current = true;
                setSelectedDate(rangeStart);
                setEndDate(rangeEnd);
            }
            setIsDragging(false);
            setHoverEndDate(null);
        };
        window.addEventListener('mouseup', handleDragEnd);
        return () => window.removeEventListener('mouseup', handleDragEnd);
    }, [isDragging, selectedDate, hoverEndDate, availabilityData]);

    // After selecting a range by drag, scroll to Booking Summary
    useEffect(() => {
        if (selectedDate && endDate && didJustFinishDragRef.current && bookingSummaryRef.current) {
            didJustFinishDragRef.current = false;
            bookingSummaryRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [selectedDate, endDate]);

    const handleDayMouseEnter = (date, status) => {
        if (!isDragging || !selectedDate || status === 'booked' || status === 'reserved' || status === 'maintenance' || isPast(date)) return;
        const d = startOfDay(date);
        const s = startOfDay(selectedDate);
        if (d >= s) {
            setHoverEndDate(d);
        } else {
            setSelectedDate(d);
            setHoverEndDate(s);
        }
    };

    const isDateInRange = (date) => {
        const effectiveEnd = endDate || hoverEndDate;
        if (!selectedDate || !effectiveEnd) return false;
        const d = startOfDay(date);
        const start = startOfDay(selectedDate);
        const end = startOfDay(effectiveEnd);
        const [min, max] = start <= end ? [start, end] : [end, start];
        return d >= min && d <= max;
    };

    const renderCalendarGrid = () => {
        const days = [];
        const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const startingDay = firstDayOfMonth.getDay();
        const totalDays = lastDayOfMonth.getDate();

        // Add days from previous month
        const prevMonthLastDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0).getDate();
        for (let i = startingDay - 1; i >= 0; i--) {
            const day = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, prevMonthLastDay - i);
            const dateStr = day.toISOString().split('T')[0];
            const availability = availabilityData[dateStr];
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isInRange = isDateInRange(day);
            
            days.push(
                <DayCell
                    key={`prev-${i}`}
                    isAdjacentMonth
                    isPast={isPast(day)}
                    isAvailable={availability?.available}
                    status={availability?.status || 'available'}
                    isSelected={isSelected}
                    isInRange={isInRange}
                    onMouseDown={() => !isPast(day) && availability?.status !== 'booked' && availability?.status !== 'reserved' && availability?.status !== 'maintenance' && handleDayMouseDown(day, availability?.status)}
                    onMouseEnter={() => handleDayMouseEnter(day, availability?.status)}
                >
                    {prevMonthLastDay - i}
                </DayCell>
            );
        }

        // Add days from current month
        for (let day = 1; day <= totalDays; day++) {
            const currentDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const dateStr = currentDay.toISOString().split('T')[0];
            const availability = availabilityData[dateStr];
            const dayIsPast = isPast(currentDay);
            const isSelected = selectedDate && isSameDay(currentDay, selectedDate);
            const isInRange = isDateInRange(currentDay);

            days.push(
                <DayCell
                    key={day}
                    isPast={dayIsPast}
                    isSelected={isSelected}
                    isInRange={isInRange}
                    isAvailable={availability?.available}
                    status={availability?.status || 'available'}
                    onMouseDown={() => !dayIsPast && availability?.status !== 'booked' && availability?.status !== 'reserved' && availability?.status !== 'maintenance' && handleDayMouseDown(currentDay, availability?.status)}
                    onMouseEnter={() => handleDayMouseEnter(currentDay, availability?.status)}
                >
                    {day}
                </DayCell>
            );
        }

        // Add days from next month
        const remainingDays = 42 - days.length;
        for (let i = 1; i <= remainingDays; i++) {
            const day = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i);
            const dateStr = day.toISOString().split('T')[0];
            const availability = availabilityData[dateStr];
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isInRange = isDateInRange(day);
            
            days.push(
                <DayCell
                    key={`next-${i}`}
                    isAdjacentMonth
                    isPast={isPast(day)}
                    isAvailable={availability?.available}
                    status={availability?.status || 'available'}
                    isSelected={isSelected}
                    isInRange={isInRange}
                    onMouseDown={() => !isPast(day) && availability?.status !== 'booked' && availability?.status !== 'reserved' && availability?.status !== 'maintenance' && handleDayMouseDown(day, availability?.status)}
                    onMouseEnter={() => handleDayMouseEnter(day, availability?.status)}
                >
                    {i}
                </DayCell>
            );
        }

        return days;
    };

    const handleBook = () => {
        if (!isUserAuthenticated) {
            toast.info('Please login to make a reservation');
            history.push('/login', { from: location.pathname + location.search });
            return;
        }

        const checkInDate = selectedDate || (checkInParam ? parseISO(checkInParam) : null);
        const checkOutDate = endDate || (checkOutParam ? parseISO(checkOutParam) : null);

        if (!checkInDate || !checkOutDate || !selectedRoomTypeId) {
            toast.error('Please select your dates and room before proceeding to payment');
            return;
        }

        const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
        const numberOfGuests = Number(guestsParam || 1);

        const pendingBooking = {
            roomTypeId: selectedRoomTypeId,
            roomTypeName: selectedRoomType,
            checkIn: checkInDate.toISOString(),
            checkOut: checkOutDate.toISOString(),
            numberOfRooms: 1,
            totalPrice: calculateTotalPrice(),
            guestDetails: {
                numberOfGuests
            },
            pricing: {
                pricePerNight: roomPrice,
                nights
            }
        };

        try {
            localStorage.setItem('pendingBooking', JSON.stringify(pendingBooking));
        } catch (error) {
            console.error('Error saving pending booking:', error);
            toast.error('Could not save your booking details, please try again');
            return;
        }

        history.push('/booking-details');
    };

    const calculateTotalPrice = () => {
        if (!selectedDate || !endDate || !roomPrice) return 0;
        const days = Math.ceil((endDate - selectedDate) / (1000 * 60 * 60 * 24));
        return days * roomPrice;
    };

    if (loading) {
        return <Container>Loading calendar...</Container>;
    }

    return (
        <Container>
            <Title>Room Availability Calendar</Title>
            {searchData && (
                <SearchInfo>
                    <SearchInfoItem>
                        <strong>Selected Room:</strong> {searchData.roomTypeName}
                    </SearchInfoItem>
                    <SearchInfoItem>
                        <strong>Number of Guests:</strong> {searchData.guests}
                    </SearchInfoItem>
                    <SearchInfoItem>
                        <strong>Price per night:</strong> ${roomPrice}
                    </SearchInfoItem>
                </SearchInfo>
            )}
            {searchData && !isRangeAvailable && (
                <AvailabilityMessage type="error">
                    The selected date range is not available for this room type. Please select different dates.
                </AvailabilityMessage>
            )}
            <RoomTypeSelect 
                value={selectedRoomType || ''} 
                onChange={handleRoomTypeChange}
            >
                {roomTypes.map((type, index) => (
                    <option key={`room-type-${type}-${index}`} value={type}>
                        {type}
                    </option>
                ))}
            </RoomTypeSelect>
            <LegendContainer>
                <LegendItem>
                    <LegendColor status="available" />
                    <LegendText>Available</LegendText>
                </LegendItem>
                <LegendItem>
                    <LegendColor status="reserved" />
                    <LegendText>Reserved</LegendText>
                </LegendItem>
                <LegendItem>
                    <LegendColor status="booked" />
                    <LegendText>Booked</LegendText>
                </LegendItem>
                <LegendItem>
                    <LegendColor status="maintenance" />
                    <LegendText>Maintenance</LegendText>
                </LegendItem>
                <LegendItem>
                    <LegendColor status="selected" />
                    <LegendText>Selected Date</LegendText>
                </LegendItem>
                <LegendItem>
                    <LegendColor status="range" />
                    <LegendText>Selected Range</LegendText>
                </LegendItem>
            </LegendContainer>
            {(selectedDate && endDate) && (
                <JumpToSummaryLink
                    type="button"
                    onClick={() => bookingSummaryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                >
                    ↓ Go to Booking Summary
                </JumpToSummaryLink>
            )}
            {selectedRoomType ? (
                <>
                    <DragInstruction>
                        <span role="img" aria-hidden>👆</span>
                        Drag across the calendar to select your check-in and check-out dates. Start on one day and drag to another (end date must be on or after start).
                    </DragInstruction>
                    <CalendarWrapper>
                        <MonthNavigation>
                            <NavButton 
                                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                                disabled={currentDate <= new Date()}
                            >
                                Previous Month
                            </NavButton>
                            <MonthTitle>{format(currentDate, 'MMMM yyyy')}</MonthTitle>
                            <NavButton onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
                                Next Month
                            </NavButton>
                        </MonthNavigation>
                        <CalendarHeader>
                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                <div key={day}>{day}</div>
                            ))}
                        </CalendarHeader>
                        <CalendarGrid style={{ userSelect: isDragging ? 'none' : undefined }} title={isDragging ? 'Release to set end date' : 'Drag from start to end date to select a range'}>
                            {renderCalendarGrid()}
                        </CalendarGrid>
                    </CalendarWrapper>
                    {(selectedDate && endDate) && (
                        <RangeInfoBill>
                            <RangeInfoTitle>Selected range</RangeInfoTitle>
                            <RangeInfoRow>
                                <RangeInfoLabel>Check-in:</RangeInfoLabel>
                                <RangeInfoValue>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</RangeInfoValue>
                            </RangeInfoRow>
                            <RangeInfoRow>
                                <RangeInfoLabel>Check-out:</RangeInfoLabel>
                                <RangeInfoValue>{format(endDate, 'EEEE, MMMM d, yyyy')}</RangeInfoValue>
                            </RangeInfoRow>
                            <RangeInfoRow>
                                <RangeInfoLabel>Nights:</RangeInfoLabel>
                                <RangeInfoValue>
                                    {Math.ceil((endDate - selectedDate) / (1000 * 60 * 60 * 24))} night(s)
                                </RangeInfoValue>
                            </RangeInfoRow>
                        </RangeInfoBill>
                    )}
                </>
            ) : (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                    Please select a room type to view availability
                </div>
            )}
            {(selectedDate || checkInParam) && (endDate || checkOutParam) && roomPrice && (
                <ReceiptContainer ref={bookingSummaryRef} id="booking-summary">
                    <ReceiptHeader>
                        <ReceiptTitle>Booking Summary</ReceiptTitle>
                        <ReceiptSubtitle>Pre-payment Receipt</ReceiptSubtitle>
                    </ReceiptHeader>
                    <ReceiptItem>
                        <ReceiptLabel>Room Type:</ReceiptLabel>
                        <ReceiptValue>{selectedRoomType}</ReceiptValue>
                    </ReceiptItem>
                    <ReceiptItem>
                        <ReceiptLabel>Check-in Date:</ReceiptLabel>
                        <ReceiptValue>{format(selectedDate || parseISO(checkInParam), 'MMMM d, yyyy')}</ReceiptValue>
                    </ReceiptItem>
                    <ReceiptItem>
                        <ReceiptLabel>Check-out Date:</ReceiptLabel>
                        <ReceiptValue>{format(endDate || parseISO(checkOutParam), 'MMMM d, yyyy')}</ReceiptValue>
                    </ReceiptItem>
                    <ReceiptItem>
                        <ReceiptLabel>Number of Nights:</ReceiptLabel>
                        <ReceiptValue>{Math.ceil(((endDate || parseISO(checkOutParam)) - (selectedDate || parseISO(checkInParam))) / (1000 * 60 * 60 * 24))}</ReceiptValue>
                    </ReceiptItem>
                    <ReceiptItem>
                        <ReceiptLabel>Price per Night:</ReceiptLabel>
                        <ReceiptValue>${roomPrice}</ReceiptValue>
                    </ReceiptItem>
                    <ReceiptItem>
                        <ReceiptLabel>Total Amount:</ReceiptLabel>
                        <ReceiptValue bold>${calculateTotalPrice()}</ReceiptValue>
                    </ReceiptItem>
                </ReceiptContainer>
            )}
            {!isUserAuthenticated && !searchData && (
                <LoginPrompt>
                    <p>Login to make a reservation and access exclusive deals!</p>
                    <button onClick={() => history.push('/login', { from: location.pathname + location.search })}>
                        Login / Register
                    </button>
                </LoginPrompt>
            )}
            {isUserAuthenticated && selectedDate && endDate && (
                <ButtonContainer>
                    <Button onClick={handleBook}>
                        Proceed to Payment
                    </Button>
                </ButtonContainer>
            )}
        </Container>
    );
};

export default AvailabilityCalendar; 