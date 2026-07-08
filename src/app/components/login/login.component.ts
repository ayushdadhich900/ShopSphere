import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email = '';

  password = '';

  rememberMe = false;

  showPassword = false;

  togglePassword() {

    this.showPassword = !this.showPassword;

  }

  login() {

    alert('Login Successful');

    console.log({

      email: this.email,

      password: this.password,

      remember: this.rememberMe

    });

  }

}