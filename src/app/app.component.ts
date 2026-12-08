import { Component, OnInit } from '@angular/core';

type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'payout-app';
  theme: Theme = 'light';

  ngOnInit(): void {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia?.(
      '(prefers-color-scheme: dark)',
    ).matches;
    this.applyTheme(
      saved === 'dark' || saved === 'light'
        ? saved
        : prefersDark
          ? 'dark'
          : 'light',
    );
  }

  toggleTheme(): void {
    this.applyTheme(this.theme === 'dark' ? 'light' : 'dark');
    localStorage.setItem(THEME_KEY, this.theme);
  }

  private applyTheme(theme: Theme): void {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
  }
}
