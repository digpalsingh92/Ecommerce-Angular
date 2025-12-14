import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../services/auth';
import { CommonModule } from '@angular/common';
import { ThemeService } from '../../services/theme';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  isAuthenticated$;
  dropdownOpen = false;
  isDarkMode;

  constructor(public authService: Auth, public themeService: ThemeService) {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.isDarkMode = this.themeService.isDarkMode;
  }

  logout(): void {
    this.dropdownOpen = false;
    this.authService.logout();
  }

  getUser() {
    return this.authService.getUser();
  }

  toggleDropdown(): void {
    this.dropdownOpen = !this.dropdownOpen;
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const dropdown = target.closest('.navbar__user-dropdown');
    
    // Close dropdown if clicking outside
    if (!dropdown && this.dropdownOpen) {
      this.dropdownOpen = false;
    }
  }
}
