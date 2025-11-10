import type { Room, Reservation } from './types';
import { addDays } from 'date-fns';

export const mockRooms: Room[] = [
  { id: 'R101', roomNumber: '101', type: 'Single', price: 80, status: 'Available' },
  { id: 'R102', roomNumber: '102', type: 'Double', price: 120, status: 'Occupied' },
  { id: 'R103', roomNumber: '103', type: 'Single', price: 85, status: 'Available' },
  { id: 'R201', roomNumber: '201', type: 'Suite', price: 250, status: 'Maintenance' },
  { id: 'R202', roomNumber: '202', type: 'Double', price: 130, status: 'Available' },
  { id: 'R203', roomNumber: '203', type: 'Double', price: 130, status: 'Occupied' },
  { id: 'R301', roomNumber: '301', type: 'Single', price: 90, status: 'Available' },
  { id: 'R302', roomNumber: '302', type: 'Suite', price: 260, status: 'Available' },
];

const today = new Date();

export const mockReservations: Reservation[] = [
  {
    id: 'RES001',
    guestName: 'Alice Johnson',
    roomId: 'R102',
    roomNumber: '102',
    checkIn: addDays(today, -2),
    checkOut: addDays(today, 3),
    status: 'Checked-in',
  },
  {
    id: 'RES002',
    guestName: 'Bob Williams',
    roomId: 'R203',
    roomNumber: '203',
    checkIn: addDays(today, -1),
    checkOut: addDays(today, 5),
    status: 'Checked-in',
  },
  {
    id: 'RES003',
    guestName: 'Charlie Brown',
    roomId: 'R301',
    roomNumber: '301',
    checkIn: addDays(today, 1),
    checkOut: addDays(today, 4),
    status: 'Confirmed',
  },
  {
    id: 'RES004',
    guestName: 'Diana Miller',
    roomId: 'R101',
    roomNumber: '101',
    checkIn: addDays(today, 2),
    checkOut: addDays(today, 7),
    status: 'Confirmed',
  },
  {
    id: 'RES005',
    guestName: 'Ethan Davis',
    roomId: 'R202',
    roomNumber: '202',
    checkIn: addDays(today, -10),
    checkOut: addDays(today, -5),
    status: 'Checked-out',
  },
  {
    id: 'RES006',
    guestName: 'Fiona Clark',
    roomId: 'R302',
    roomNumber: '302',
    checkIn: addDays(today, 10),
    checkOut: addDays(today, 12),
    status: 'Cancelled',
  },
];
