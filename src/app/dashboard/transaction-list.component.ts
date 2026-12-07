import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Transaction } from './dashboard.models';

@Component({
  selector: 'app-transaction-list',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Transazioni</h2>
      <ul>
        @for (transaction of transactions; track transaction.id) {
          <li>{{ transaction.description }}: {{ transaction.amount | currency:'EUR' }}</li>
        } @empty {
          <li>Nessuna transazione</li>
        }
      </ul>
    </section>
  `
})
export class TransactionListComponent {
  @Input({ required: true }) transactions!: Transaction[];
}
