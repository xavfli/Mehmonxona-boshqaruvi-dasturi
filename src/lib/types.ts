export type RoomStatus = 'Available' | 'Occupied' | 'Maintenance';
export type RoomType = 'Single' | 'Double' | 'Suite';

export interface Room {
  id: string;
  roomNumber: string;
  type: RoomType;
  price: number;
  status: RoomStatus;
}

export type ReservationStatus = 'Confirmed' | 'Checked-in' | 'Checked-out' | 'Cancelled';

export interface Reservation {
  id: string;
  guestName: string;
  roomId: string;
  roomNumber: string;
  checkIn: Date;
  checkOut: Date;
  status: ReservationStatus;
}
