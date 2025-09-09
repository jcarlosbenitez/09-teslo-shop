import { AuthService } from '@/auth/services/auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {
  fb = inject(FormBuilder)
  hasError = signal(false)
  isposting = signal(false)
  AuthService = inject(AuthService)
  router = inject(Router)

  registerForm = this.fb.group({
    email: ['', Validators.required, Validators.email],
    password: ['', [Validators.required, Validators.minLength(6),
      Validators.maxLength(50),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/) ]],
    fullName: ['', [Validators.required, Validators.minLength(1)]]
  })

  onSubmit() {
    if (this.registerForm.invalid) {
      this.hasError.set(true)
      setTimeout(() => {
        this.hasError.set(false)
      }, 2000)
      return
    }
    const { email = '', password = '', fullName ='' } = this.registerForm.value
    console.log({ email, password, fullName })
    this.AuthService.register(email!, password!, fullName!).subscribe((isAuthenticated) => {
      if (isAuthenticated) {
        this.router.navigateByUrl('/');
        return
      }
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000)
    })
  }
}
