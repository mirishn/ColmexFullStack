import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Signup page layout: Colmex image on the left, the current step on the right. */
@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {}
