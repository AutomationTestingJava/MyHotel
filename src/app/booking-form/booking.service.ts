import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BookingRequest } from './booking.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private apiUrl = 'http://localhost:3000/api/bookings';

  constructor(private http: HttpClient) {}

  // Create a new booking
  submitBooking(bookingData: BookingRequest): Observable<BookingRequest> {
    return this.http.post<BookingRequest>(this.apiUrl, bookingData);
  }

  // Fetch all bookings
  getBookings(): Observable<BookingRequest[]> {
    return this.http.get<BookingRequest[]>(this.apiUrl);
  }

  // Fetch a single booking by ID
  getBookingById(id: number): Observable<BookingRequest> {
    return this.http.get<BookingRequest>(`${this.apiUrl}/${id}`);
  }

  // Update an existing booking
  updateBooking(id: number, bookingData: BookingRequest): Observable<BookingRequest> {
    return this.http.put<BookingRequest>(`${this.apiUrl}/${id}`, bookingData);
  }

  // Delete a booking by ID
  deleteBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
