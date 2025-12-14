import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { LocalStorageService } from '../local-storage';

interface AuthResponse {
  token: string;
  user: any;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private isAuthenticatedSubject!: BehaviorSubject<boolean>;
  public isAuthenticated$!: Observable<boolean>;

  constructor(
    private http: HttpClient, 
    private router: Router,
    private localStorage: LocalStorageService
  ) {
    // Initialize after dependencies are injected to ensure platform check works
    this.isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
    this.isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  }

  private hasToken(): boolean {
    return !!this.localStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  getToken(): string | null {
    return this.localStorage.getItem('authToken');
  }

  getUser(): any {
    const userStr = this.localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      tap((response: AuthResponse) => {
        if (response.token) {
          this.localStorage.setItem('authToken', response.token);
          this.localStorage.setItem('user', JSON.stringify(response.user));
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }


  signup(fullName: string, email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, { fullName, email, password, role: 'customer' }).pipe(
      tap((response: AuthResponse) => {
        // If API returns token on signup, store it
        if (response.token) {
          this.localStorage.setItem('authToken', response.token);
          this.localStorage.setItem('user', JSON.stringify(response.user));
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  logout(): void {
    this.localStorage.removeItem('authToken');
    this.localStorage.removeItem('user');
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  checkAuth(): boolean {
    const token = this.getToken();
    if (token) {
      this.isAuthenticatedSubject.next(true);
      return true;
    }
    this.isAuthenticatedSubject.next(false);
    return false;
  }
}
