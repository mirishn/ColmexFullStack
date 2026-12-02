import { Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgIf],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  user = this.auth.user;
  loggingOut = false;

  logout(): void {
    this.loggingOut = true;
    this.auth.logout().subscribe(() => this.router.navigate(['/login']));
  }
}
