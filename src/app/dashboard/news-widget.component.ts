import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-news-widget',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>Le notizie non sono disponibili nella demo.</p>
  `
})
export class NewsWidgetComponent {}
