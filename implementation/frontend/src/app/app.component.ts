import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <div class="site-shell">
      <header class="site-header">
        <a class="brand" routerLink="/books" aria-label="Reading List home">
          <span class="brand-mark" aria-hidden="true">R</span>
          <span>Reading List</span>
        </a>
        <p class="header-note">A little space for every story.</p>
      </header>
      <main class="main-content">
        <router-outlet />
      </main>
      <footer class="site-footer">Made for the books you carry with you.</footer>
    </div>
  `
})
export class AppComponent {
}
