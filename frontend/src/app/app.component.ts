import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <header>
        <div class="header-content">
          <div class="logo">
            <span class="logo-icon">💪</span>
            <div class="logo-text">
              <h1>GymTracker</h1>
              <span class="tagline">Track your progress</span>
            </div>
          </div>
        </div>
        <div class="header-decoration"></div>
      </header>
      <main>
        <app-workout-list></app-workout-list>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      max-width: 1400px;
      margin: 0 auto;
      min-height: 100vh;
    }

    header {
      background: var(--card);
      color: var(--text);
      padding: 0;
      margin-bottom: 0;
      position: relative;
      overflow: hidden;
      border-bottom: 1px solid var(--border);
    }

    @media (min-width: 768px) {
      header {
        border-radius: var(--radius-xl);
        margin-bottom: 24px;
        box-shadow: var(--shadow-lg);
        border: 1px solid rgba(255, 255, 255, 0.8);
      }
    }

    .header-content {
      position: relative;
      z-index: 2;
      padding: 20px 24px;
    }

    @media (min-width: 768px) {
      .header-content {
        padding: 28px 32px;
      }
    }

    .header-decoration {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 50%;
      background: var(--gradient-primary);
      opacity: 0.08;
      transform: skewX(-20deg) translateX(30%);
      pointer-events: none;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-icon {
      font-size: 40px;
      line-height: 1;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1));
    }

    @media (min-width: 768px) {
      .logo-icon {
        font-size: 48px;
      }
    }

    .logo-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    h1 {
      margin: 0;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.03em;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.1;
    }

    @media (min-width: 768px) {
      h1 {
        font-size: 32px;
      }
    }

    .tagline {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-muted);
      letter-spacing: 0.02em;
    }

    @media (min-width: 768px) {
      .tagline {
        font-size: 14px;
      }
    }

    main {
      position: relative;
    }
  `]
})
export class AppComponent {
  title = 'Gym Tracker';
}
