import { Injectable, signal, effect, inject } from '@angular/core';
import { LocalStorageService } from '../local-storage';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private localStorageService = inject(LocalStorageService);
  
  // Signal to track dark mode state
  isDarkMode = signal<boolean>(this.getInitialTheme());

  constructor() {
    // Apply theme on initialization
    this.applyTheme(this.isDarkMode());

    // Effect to apply theme whenever isDarkMode changes
    effect(() => {
      this.applyTheme(this.isDarkMode());
    });
  }

  private getInitialTheme(): boolean {
    const savedTheme = this.localStorageService.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }

    // Fall back to system preference (only in browser)
    if (this.localStorageService.isBrowserEnvironment()) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    // Default to light theme for SSR
    return false;
  }

  private applyTheme(isDark: boolean): void {
    // Only manipulate DOM in browser environment
    if (!this.localStorageService.isBrowserEnvironment()) {
      return;
    }

    if (isDark) {
      document.documentElement.classList.add('dark-theme');
      document.documentElement.classList.remove('light-theme');
      this.localStorageService.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.add('light-theme');
      document.documentElement.classList.remove('dark-theme');
      this.localStorageService.setItem('theme', 'light');
    }
  }

  toggleTheme(): void {
    this.isDarkMode.update((current) => !current);
  }
  setTheme(isDark: boolean): void {
    this.isDarkMode.set(isDark);
  }
}
