import { Routes } from '@angular/router';
import { Home } from './components/home/home';
// import { About } from './components/about/about';
import { SignupComponent } from './components/signup/signup';
import { LoginComponent } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ProfileComponent } from './components/profile/profile';
import { Products } from './components/products/products';
import { Contact } from './components/contact/contact';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
    { path: '', component: Home },
    // { path: 'about', component: About },
    { path: 'products', component: Products },
    
    // Guest-only routes (redirect to home if already logged in)
    { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
    { path: 'signup', component: SignupComponent, canActivate: [guestGuard] },
    { path: 'contact-us', component: Contact },
    
    // Protected routes (require authentication)
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
    { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
    // Example: { path: 'orders', component: OrdersComponent, canActivate: [authGuard] },
];
