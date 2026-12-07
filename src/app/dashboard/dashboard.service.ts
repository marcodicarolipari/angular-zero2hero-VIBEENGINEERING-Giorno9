import { Injectable, signal } from '@angular/core';
import { defer, Observable, of } from 'rxjs';
import { DashboardData } from './dashboard.models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private revision = 0;

  // Dati dimostrativi: sostituire con la chiamata al servizio reale.
  getDashboard(): Observable<DashboardData> {
    return defer(() => {
      const revision = this.revision++;
      return of({
        account: { id: 'conto-demo', balance: 1000 + revision },
        transactions: [
          { id: '1', description: 'Operazione dimostrativa', amount: 25 + revision }
        ]
      });
    });
  }
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly unread = signal(3);
  readonly unreadCount = this.unread.asReadonly();

  markAllRead(): void {
    this.unread.set(0);
  }
}

@Injectable({ providedIn: 'root' })
export class UserService {
  // Profilo dimostrativo: l'accesso reale va autorizzato dal backend.
  readonly user = signal<{ tier: 'standard' | 'gold' }>({ tier: 'standard' }).asReadonly();
}
