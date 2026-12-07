import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-premium-analytics-widget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Analisi premium</h2>
    <p>Analisi dimostrative non collegate a dati reali.</p>
  `
})
export class PremiumAnalyticsWidgetComponent {}
