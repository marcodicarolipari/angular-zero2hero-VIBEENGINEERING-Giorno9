import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { map, switchMap, timer } from 'rxjs';
import { BalanceWidgetComponent } from './balance-widget.component';
import { DashboardService, UserService } from './dashboard.service';
import { InvestmentChartWidgetComponent } from './investment-chart-widget.component';
import { NewsWidgetComponent } from './news-widget.component';
import { NotificationBadgeComponent } from './notification-badge.component';
import { PremiumAnalyticsWidgetComponent } from './premium-analytics-widget.component';
import { QuickActionsWidgetComponent } from './quick-actions-widget.component';
import { TickerComponent } from './ticker.component';
import { TransactionListComponent } from './transaction-list.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    AsyncPipe,
    BalanceWidgetComponent,
    QuickActionsWidgetComponent,
    InvestmentChartWidgetComponent,
    NewsWidgetComponent,
    PremiumAnalyticsWidgetComponent,
    TransactionListComponent,
    TickerComponent,
    NotificationBadgeComponent
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  private readonly dashboardService = inject(DashboardService);
  readonly user = inject(UserService).user;
  readonly newsRequested = signal(false);

  // Ogni risposta crea nuovi riferimenti per gli input dei widget.
  readonly dashboard$ = timer(0, 30_000).pipe(
    switchMap(() => this.dashboardService.getDashboard()),
    map(data => ({
      ...data,
      account: { ...data.account },
      transactions: data.transactions.map(transaction => ({ ...transaction }))
    }))
  );
}
