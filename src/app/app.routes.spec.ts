import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { DashboardComponent } from './dashboard/dashboard.component';

describe('Rotta predefinita', () => {
  it('reindirizza la pagina iniziale alla dashboard', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/', DashboardComponent);

    expect(component).toBeInstanceOf(DashboardComponent);
    expect(TestBed.inject(Router).url).toBe('/dashboard');
  });
});
