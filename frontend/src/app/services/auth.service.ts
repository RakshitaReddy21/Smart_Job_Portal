import { Injectable }                       from '@angular/core';
import { HttpClient }                       from '@angular/common/http';
import { Router }                           from '@angular/router';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { AuthResponse, User }               from '../models/job.model';

const API_BASE = 'http://localhost:3000/api';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  // ✅ FIXED REGISTER API
  register(data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    location?: string;
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_BASE}/register`, data).pipe(
      tap(res => this.saveSession(res))
    );
  }

  // ✅ FIXED LOGIN API
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${API_BASE}/login`, { email, password }).pipe(
      tap(res => this.saveSession(res))
    );
  }

  // Logout
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  // Helpers
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  // Private Helpers
  private saveSession(res: AuthResponse): void {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this.currentUserSubject.next(res.user);
  }

  private getStoredUser(): User | null {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  }
}