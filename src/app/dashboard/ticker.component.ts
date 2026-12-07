import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map, share, Subject, timer } from 'rxjs';

@Component({
  selector: 'app-ticker',
  imports: [AsyncPipe, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Prezzo dimostrativo</h2>
      <p>{{ price$ | async | currency:'EUR' }}</p>
    </section>
  `
})
export class TickerComponent {
  // Il Subject condiviso emette finché il template è sottoscritto.
  readonly price$ = timer(0, 1000).pipe(
    map(tick => 100 + tick),
    share({ connector: () => new Subject<number>() })
  );
}
