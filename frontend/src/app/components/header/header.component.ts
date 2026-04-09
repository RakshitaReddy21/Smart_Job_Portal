// components/header/header.component.ts
import { Component, OnInit } from '@angular/core';
import { Router }            from '@angular/router';
import { AuthService }       from '../../services/auth.service';
import { User }              from '../../models/job.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls:   ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  currentUser: User | null = null;
  menuOpen = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Subscribe to user state — header updates automatically on login/logout
    this.auth.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  logout(): void {
    this.auth.logout();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  get isLoggedIn(): boolean {
    return this.auth.isLoggedIn();
  }
}