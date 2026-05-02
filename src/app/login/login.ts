import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';
  error = false;

  validUser = "admin";
  validPass = "1234";

  login() {
    if (this.username === this.validUser && this.password === this.validPass) {
      alert("Login Successful");
      this.error = false;
    } else {
      this.error = true;
    }
  }
}