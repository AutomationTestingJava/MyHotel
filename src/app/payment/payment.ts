import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {ReactiveFormsModule} from '@angular/forms';
declare const bootstrap: any;

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class Payment {
  form: FormGroup;

  pricePerNight: number = 2500;
  nights: number = 4;
  baseDiscount: number = 1500;
  extraDiscount: number = 0;

  toastMessage: string = '';
  toastClass: string = 'bg-success';

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required],
      promoCode: [''],
      paymentMethod: ['', Validators.required],
      cardNumber: [''],
      expiry: [''],
      cvv: ['']
    });
  }

  get subtotal(): number {
    return this.pricePerNight * this.nights;
  }

  get totalDiscount(): number {
    return this.baseDiscount + this.extraDiscount;
  }

  get totalPrice(): number {
    return this.subtotal - this.totalDiscount;
  }

  applyPromo(): void {
    const code = this.form.get('promoCode')?.value?.trim().toUpperCase();
    const toastEl = document.getElementById('promoToast');
    const toastBody = document.getElementById('toastMessage');

    if (code === 'WELCOME500') {
      this.extraDiscount = 500;
      this.toastMessage = 'Promo applied: ₹500 off!';
      this.toastClass = 'bg-success';
    } else if (!code) {
      this.toastMessage = 'Please enter a promo code.';
      this.toastClass = 'bg-danger';
    } else {
      this.toastMessage = 'Invalid promo code.';
      this.toastClass = 'bg-danger';
    }

    if (toastBody) toastBody.textContent = this.toastMessage;
    if (toastEl) {
      toastEl.className = `toast align-items-center text-white ${this.toastClass} border-0`;
      new bootstrap.Toast(toastEl).show();
    }
  }

  submit(): void {
    if (this.form.valid) {
      const payload = {
        ...this.form.value,
        pricePerNight: this.pricePerNight,
        nights: this.nights,
        subtotal: this.subtotal,
        discount: this.totalDiscount,
        total: this.totalPrice
      };
      console.log('Payment submitted:', payload);
      alert(`Payment of ₹${this.totalPrice.toLocaleString()} successful!`);
    } else {
      alert('Please fill all required fields correctly.');
    }
  }
}
