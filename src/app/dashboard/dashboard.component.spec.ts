import { signal } from '@angular/core';
import { DeferBlockBehavior, DeferBlockState, fakeAsync, flushMicrotasks, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import { BalanceWidgetComponent } from './balance-widget.component';
import { DashboardComponent } from './dashboard.component';
import { DashboardData } from './dashboard.models';
import { DashboardService, NotificationService, UserService } from './dashboard.service';
import { TransactionListComponent } from './transaction-list.component';

describe('DashboardComponent', () => {
  it('aggiorna gli input con nuovi riferimenti a ogni polling e interrompe il polling alla distruzione', fakeAsync(() => {
    const data: DashboardData = {
      account: { id: '1', balance: 100 },
      transactions: [{ id: '1', description: 'Prima', amount: 10 }]
    };
    const service = jasmine.createSpyObj<DashboardService>('DashboardService', ['getDashboard']);
    service.getDashboard.and.callFake(() => of(data));
    TestBed.configureTestingModule({
      imports: [DashboardComponent],
      deferBlockBehavior: DeferBlockBehavior.Manual,
      providers: [{ provide: DashboardService, useValue: service }]
    });

    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.autoDetectChanges();
    tick(0);
    fixture.getDeferBlocks().then(blocks => blocks[1].render(DeferBlockState.Complete));
    flushMicrotasks();
    const balance = fixture.debugElement.query(By.directive(BalanceWidgetComponent)).componentInstance as BalanceWidgetComponent;
    const list = fixture.debugElement.query(By.directive(TransactionListComponent)).componentInstance as TransactionListComponent;
    const previousAccount = balance.account;
    const previousTransactions = list.transactions;
    const previousTransaction = list.transactions[0];

    data.account.balance = 200;
    data.transactions[0].description = 'Aggiornata';
    tick(30_000);

    expect(service.getDashboard).toHaveBeenCalledTimes(2);
    expect(balance.account).not.toBe(previousAccount);
    expect(list.transactions).not.toBe(previousTransactions);
    expect(list.transactions[0]).not.toBe(previousTransaction);
    expect(previousAccount.balance).toBe(100);
    expect(previousTransaction.description).toBe('Prima');
    expect(fixture.nativeElement.textContent).toContain('200.00');
    expect(fixture.nativeElement.textContent).toContain('Aggiornata');

    fixture.destroy();
    tick(30_000);
    expect(service.getDashboard).toHaveBeenCalledTimes(2);
  }));

  it('aggiorna ticker e notifiche tramite async pipe e signal', fakeAsync(() => {
    TestBed.configureTestingModule({ imports: [DashboardComponent] });
    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.autoDetectChanges();
    tick(0);
    expect(fixture.nativeElement.querySelector('app-ticker').textContent).toContain('100.00');
    expect(fixture.nativeElement.querySelector('app-notification-badge').textContent).toContain('3');

    TestBed.inject(NotificationService).markAllRead();
    tick(1_000);
    expect(fixture.nativeElement.querySelector('app-ticker').textContent).toContain('101.00');
    expect(fixture.nativeElement.querySelector('app-notification-badge').textContent).toContain('0');
    fixture.destroy();
  }));

  it('carica le news solo su interazione e mostra le analisi solo agli utenti gold', fakeAsync(() => {
    const user = signal<{ tier: 'standard' | 'gold' }>({ tier: 'standard' });
    TestBed.configureTestingModule({
      imports: [DashboardComponent],
      deferBlockBehavior: DeferBlockBehavior.Playthrough,
      providers: [{ provide: UserService, useValue: { user: user.asReadonly() } }]
    });
    const fixture = TestBed.createComponent(DashboardComponent);
    fixture.autoDetectChanges();
    tick(0);
    expect(fixture.nativeElement.querySelector('app-news-widget')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-premium-analytics-widget')).toBeNull();

    const newsButton: HTMLButtonElement = fixture.nativeElement.querySelector('.news-slot button');
    newsButton.focus();
    newsButton.click();
    tick(200);
    expect(fixture.nativeElement.querySelector('app-news-widget')).not.toBeNull();
    expect(document.activeElement).toBe(newsButton);
    expect(newsButton.getAttribute('aria-disabled')).toBe('true');

    user.set({ tier: 'gold' });
    tick(200);
    expect(fixture.nativeElement.querySelector('app-premium-analytics-widget')).not.toBeNull();
    user.set({ tier: 'standard' });
    tick(0);
    expect(fixture.nativeElement.querySelector('app-premium-analytics-widget')).toBeNull();
    fixture.destroy();
  }));
});
