import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  name = '';
  username = '';
  email = '';
  password = '';
  bio = '';
  skills = '';

  constructor(private auth: AuthService) {}

  register() {
    const data = {
      name: this.name,
      username: this.username,
      email: this.email,
      password: this.password,
      bio: this.bio,
      skills: this.skills.split(',').map((item) => item.trim()).filter((item) => item !== '')
    };

    this.auth.register(data).subscribe({
      next: () => {
        alert('User created');
      },
      error: (err: any) => {
        if (err?.error?.suggested_username) {
          alert(err.error.error + ' Suggested username: ' + err.error.suggested_username);
        } else {
          alert(err?.error?.error || 'Register failed');
        }
      }
    });
  }
}