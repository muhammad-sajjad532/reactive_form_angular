import { Component } from '@angular/core';
import {FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormArray } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss'
})
export class ReactiveForm {
  signupForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    phones: new FormArray([new FormControl('', Validators.required)]), // FormArray for multiple phones
  });

  // Step 2: Easy getter to access phones
  get phones() {
    return this.signupForm.get('phones') as FormArray;
  }

  // Step 3: Add new phone field dynamically
  addPhone() {
    this.phones.push(new FormControl('', Validators.required));
  }

  // Step 4: Submit function
  onSubmit() {
    console.log(this.signupForm.value);
    alert('Form Submitted! ✅');
  }
}
