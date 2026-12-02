import { Routes } from '@angular/router';
import { SignupComponent } from './signup/signup-main/signup.component';
import { SignupStep1Component } from './signup/signup-step1/signup-step1.component';
import { SignupStep2Component } from './signup/signup-step2/signup-step2.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { authGuard, guestGuard } from './auth/auth.guards';

// All pages share the same layout: image on the left, card on the right.
export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'signup',
    component: SignupComponent,
    canActivate: [guestGuard],
    children: [
      { path: '', component: SignupStep1Component },
      { path: 'password', component: SignupStep2Component }
    ]
  },
  {
    path: 'login',
    component: SignupComponent,
    canActivate: [guestGuard],
    children: [{ path: '', component: LoginComponent }]
  },
  {
    path: 'home',
    component: SignupComponent,
    canActivate: [authGuard],
    children: [{ path: '', component: HomeComponent }]
  },
  { path: '**', redirectTo: 'home' }
];
