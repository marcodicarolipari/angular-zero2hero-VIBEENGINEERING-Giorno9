import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Account } from './dashboard.models';

@Component({
  selector: 'app-balance-widget',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Saldo</h2>
      <p>{{ account.balance | currency:'EUR' }}</p>
    </section>
  `
})
export class BalanceWidgetComponent {
  @Input({ required: true }) account!: Account;
}
