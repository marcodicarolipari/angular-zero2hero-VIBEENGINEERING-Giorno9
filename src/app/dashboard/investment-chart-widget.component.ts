import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-investment-chart-widget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2>Investimenti</h2>
    <p>Grafico dimostrativo: dati e libreria non collegati.</p>
  `
})
export class InvestmentChartWidgetComponent {}
