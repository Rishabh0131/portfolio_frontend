import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })

export class ThemeService {
  private readonly storageKey = 'user-theme-preference';
  private darkMode = signal(false);

  constructor() {
    const storedPreference = localStorage.getItem(this.storageKey);

    if (storedPreference !== null) {
      this.setDarkMode(storedPreference === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.setDarkMode(prefersDark);

      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        const hasUserPreference = localStorage.getItem(this.storageKey);
        if (!hasUserPreference) {
          this.setDarkMode(e.matches);
        }
      });
    }
  }

  private setDarkMode(isDark: boolean): void {
    this.darkMode.set(isDark);
    document.body.classList.toggle('darkMode', isDark);
  }

  toggleTheme(): void {
    const newMode = !this.darkMode();
    this.setDarkMode(newMode);
    localStorage.setItem(this.storageKey, newMode ? 'dark' : 'light');
  }

  isDarkMode = this.darkMode.asReadonly();
}
