import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj: any = {
    username: '',
    password: ''
  };

  router = inject(Router);

  onLogin() {
    // Implement login logic here
    if (this.loginObj.username == 'admin' && this.loginObj.password == '112233') {
      alert(`Logging in with username: ${this.loginObj.username}`);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', this.loginObj.username);
      this.router.navigateByUrl('/enquiry-list');
    } else {
      alert('Invalid credentials. Please try again.');
    }
  }
}
