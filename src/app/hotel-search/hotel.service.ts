import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HotelDTO } from '../hotel-search/hotel.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HotelService {
  private baseUrl = 'http://localhost:8189/api/hotels';

  constructor(private http: HttpClient) {}

  getAllHotels(): Observable<HotelDTO[]> {
    return this.http.get<HotelDTO[]>(this.baseUrl);
  }

  searchHotels(keyword: string): Observable<HotelDTO[]> {
    return this.http.get<HotelDTO[]>(`${this.baseUrl}/search?keyword=${keyword}`);
  }

  createHotel(hotel: HotelDTO): Observable<HotelDTO> {
    return this.http.post<HotelDTO>(this.baseUrl, hotel);
  }

  updateHotel(id: number, hotel: HotelDTO): Observable<HotelDTO> {
    return this.http.put<HotelDTO>(`${this.baseUrl}/${id}`, hotel);
  }

  deleteHotel(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getHotelById(id: number): Observable<HotelDTO> {
    return this.http.get<HotelDTO>(`${this.baseUrl}/${id}`);
  }
}
