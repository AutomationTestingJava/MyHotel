import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.html',
  styleUrls: ['./booking-form.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule,RouterLink]
})
export class BookingForm implements OnInit {
  bookingForm!: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.bookingForm = this.fb.group({
      full_name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      check_in: ['', Validators.required],
      check_out: ['', Validators.required],
      guests: [1, [Validators.required, Validators.min(1)]],
      nights: [{ value: 1, disabled: true }, [Validators.required, Validators.min(1)]],
      room_type: ['', Validators.required],
      rooms: [1, [Validators.required, Validators.min(1)]],
      special_requests: ['', Validators.required]
    });

    this.bookingForm.get('check_in')?.valueChanges.subscribe(() => this.updateNights());
    this.bookingForm.get('check_out')?.valueChanges.subscribe(() => this.updateNights());
  }

  updateNights(): void {
    const checkIn = new Date(this.bookingForm.get('check_in')?.value);
    const checkOut = new Date(this.bookingForm.get('check_out')?.value);

    if (checkIn && checkOut && checkOut > checkIn) {
      const diff = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
      this.bookingForm.get('nights')?.setValue(diff);
    } else {
      this.bookingForm.get('nights')?.setValue(1);
    }
  }

  onSubmit(): void {
    if (this.bookingForm.valid) {
      const rawData = this.bookingForm.getRawValue();

      const bookingData = {
        ...rawData,
        special_requests: rawData.special_requests?.trim() || ''
      };

      this.http.post('http://localhost:3000/api/bookings', bookingData).subscribe({
        next: () => {
          alert('✅ Booking submitted successfully!');
          this.bookingForm.reset();
        },
        error: (err: any) => {
          console.error('Booking submission failed:', err);
          alert('❌ Failed to submit booking. Please try again.');
        }
      });
    } else {
      this.bookingForm.markAllAsTouched();
      alert('⚠️ Please correct the errors in the form before submitting.');
    }
  }
}
