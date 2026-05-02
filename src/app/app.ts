import { Component } from '@angular/core';
import { LoginComponent } from './login/login';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent],   // ✅ THIS IS THE FIX
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}