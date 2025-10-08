
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string; // Used only for frontend validation
}

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  private baseUrl = 'http://localhost:3000/api/users'; // ✅ Backend endpoint

  constructor(private http: HttpClient) {}

  register(payload: RegisterPayload): Observable<any> {
    // Strip confirmPassword before sending to backend
    const { confirmPassword, ...cleanPayload } = payload;
    return this.http.post(`${this.baseUrl}/register`, cleanPayload);
  }
}
