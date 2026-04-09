// components/footer/footer.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <span>🎯 PrepSmart AI Lite &copy; {{ year }}</span>
        <span class="divider">|</span>
        <span>Built with Angular + Node.js for interview readiness 🚀</span>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1e293b;
      color: #94a3b8;
      text-align: center;
      padding: 18px 24px;
      font-size: .85rem;
    }
    .footer-inner { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .divider { color: #475569; }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}