import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {

  static passwordStrength(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    if (!/[A-Z]/.test(value) || !/[0-9]/.test(value)) {
      return { weakPassword: true };
    }
    return null;
  }

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6),  LoginComponent.passwordStrength ])
  });

  onSubmit() {
    console.log(this.loginForm.value); // Récupère les valeurs du formulaire
  }


  onReset() {
    this.loginForm.reset(); // Réinitialise le formulaire
  }
}
