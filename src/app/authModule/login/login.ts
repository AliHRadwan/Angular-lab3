import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrls: ['./login.css', '../authModule.css']
})
export class Login {

  constructor() { }

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Login Form Submitted!', form.value);
    }
  }
}