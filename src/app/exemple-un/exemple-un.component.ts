import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {CommonModule} from "@angular/common";

@Component({
  selector: 'app-exemple-un',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './exemple-un.component.html',
  styleUrl: './exemple-un.component.scss'
})
export class ExempleUnComponent {
  myForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      name: [''],
      email: ['']
    });
  }

  setRequiredValidation() {
    this.myForm.controls['name'].setValidators([Validators.required]);
    this.myForm.controls['name'].updateValueAndValidity(); // Important !
  }

  setEmailValidation() {
    this.myForm.controls['email'].setValidators([Validators.required, Validators.email]);
    this.myForm.controls['email'].updateValueAndValidity();
  }

  onSubmit() {
   alert('GO!');
  }
}
