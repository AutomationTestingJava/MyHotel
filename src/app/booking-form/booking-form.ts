import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { BookingService } from './booking.service';
import { BookingRequest } from './booking.model';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking-form',
  templateUrl: './booking-form.html',
    standalone: true,
    imports:[CommonModule,ReactiveFormsModule],
  styleUrls: ['./booking-form.css']
})
export class BookingForm implements OnInit {
  bookingForm!: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.bookingForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      guests: [1, [Validators.required, Validators.min(1)]],
      nights: [1, [Validators.required, Validators.min(1)]],
      roomType: ['', Validators.required],
      rooms: [1, [Validators.required, Validators.min(1)]],
      specialRequests: ['']
    }, { validators: this.validateDates });
  }

  private validateDates(form: AbstractControl): ValidationErrors | null {
    const checkIn = new Date(form.get('checkIn')?.value);
    const checkOut = new Date(form.get('checkOut')?.value);
    return checkOut > checkIn ? null : { dateInvalid: true };
  }

  submit(): void {
    if (this.isLoading) return;

    if (this.bookingForm.invalid) {
      this.bookingForm.markAllAsTouched();
      this.toastr.error('Please correct the errors before submitting.');
      return;
    }

    const bookingData: BookingRequest = this.bookingForm.value;
    this.isLoading = true;

    this.bookingService.submitBooking(bookingData).subscribe({
      next: () => {
        this.toastr.success('Booking successful!');
        this.resetForm();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.router.navigate(['/payment']);
      },
      error: err => {
        const message = err?.error?.message || 'Booking failed. Please try again.';
        this.toastr.error(message);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  private resetForm(): void {
    this.bookingForm.reset({
      guests: 1,
      nights: 1,
      rooms: 1
    });
  }
}
