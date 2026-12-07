import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-quick-actions-widget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Azioni rapide</h2>
      <p>Azioni non disponibili nella demo.</p>
    </section>
  `
})
export class QuickActionsWidgetComponent {}
