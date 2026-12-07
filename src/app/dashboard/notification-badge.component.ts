import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService } from './dashboard.service';

@Component({
  selector: 'app-notification-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Notifiche non lette: {{ notifications.unreadCount() }}</h2>
      <button type="button" (click)="notifications.markAllRead()">Segna tutte come lette</button>
    </section>
  `
})
export class NotificationBadgeComponent {
  readonly notifications = inject(NotificationService);
}
