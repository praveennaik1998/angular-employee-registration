import { Component } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-employee-registration-form',
  styleUrl: './employee-registration-form.css',
  templateUrl: './employee-registration-form.html',
})
export class EmployeeRegistrationForm {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group(
      {
        name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],

        email: ['', [Validators.required, Validators.email]],

        mobile: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],

        age: ['', [Validators.required, Validators.min(18), Validators.max(60)]],

        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(
              /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
            ),
          ],
        ],

        confirmPassword: ['', Validators.required],

        terms: [false, Validators.requiredTrue],
      },
      {
        validators: this.passwordMatchValidator,
      },
    );
  }

  //custom password validator
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }

  //submit
  onSubmit() {
    if (this.registerForm.valid) {
      console.log('Form Submitted!', this.registerForm.value);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  //Reset
  resetForm() {
    this.registerForm.reset();
  }
}
