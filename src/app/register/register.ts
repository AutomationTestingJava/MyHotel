import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { ToastrService } from 'ngx-toastr';
import { RegisterService, RegisterPayload } from './user.service';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-signup',
  templateUrl: './register.html',
  imports:[CommonModule,ReactiveFormsModule,FontAwesomeModule,RouterLink],
  styleUrls: ['./register.css']
})
export class Register {
  signupForm: FormGroup;
  showPassword = false;
  showConfirmPassword = false;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  router: any;


  constructor(
    private fb: FormBuilder,
    private registerService: RegisterService,
    private toastr: ToastrService
  ) {
    this.signupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { mismatch: true };
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      const payload: RegisterPayload = {
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password
      };

      this.registerService.register(payload).subscribe({
        next: response => {
          console.log('Registration successful:', response);
          this.toastr.success('Registration successful!', 'Success');
          this.router.navigate(['/login']);
          this.signupForm.reset();
        },
        error: error => {
          console.error('Registration error:', error);
          this.toastr.error('Registration failed. Please try again.', 'Error');
        }
      });
    } else {
      this.signupForm.markAllAsTouched();
      this.toastr.warning('Please fix the errors in the form.', 'Invalid Form');
    }
  }
}
