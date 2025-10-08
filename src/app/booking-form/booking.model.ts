export interface BookingRequest {
  id?: number;
  fullName: string;
  checkIn: string;
  checkOut: string;
  email: string;
  guests: number;
  nights: number;
  roomType: 'Single' | 'Double' | 'Suite' | 'Deluxe';
  rooms: number;
  specialRequests?: string;
}
